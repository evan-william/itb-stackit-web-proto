import json
from pathlib import Path
root = Path(__file__).resolve().parents[1] / 'src/data'
lines = json.loads((root/'pricing.json').read_text())
bank = json.loads((root/'questions.json').read_text(encoding='utf8'))
totals = {}
for revision, questions in bank.items():
    scope = {}
    code = '\n'.join(lines)
    if revision == '7d2e4b8':
        code = code.replace('BULK_MIN_QTY = 5','BULK_MIN_QTY = 6')
    exec(code, scope)
    for question in questions[:2]:
        expression = question['snippet'][6:-1]
        expected = next(o['text'] for o in question['options'] if o['correct'])
        assert str(eval(expression, scope)) == expected
    assert {scope['discount_pct'](qty,member) for qty in range(10) for member in [True,False]} == {0,5,10,15}
    assert scope['discounted_total'](12000,5,False) == (57000 if revision=='a1f3c9e' else 60000)
    f = scope['discounted_total']
    totals[revision] = {(qty, member): f(12000, qty, member) for qty in range(51) for member in (False, True)}
assert all((totals['a1f3c9e'][qty, member] != totals['7d2e4b8'][qty, member]) == (qty == 5) for qty in range(51) for member in (False, True))
assert [(totals['a1f3c9e'][case], totals['7d2e4b8'][case]) for case in [(4,True),(5,True),(5,False),(6,True)]] == [(43200,43200),(51000,54000),(57000,60000),(61200,61200)]
print('Verified both revisions and quantities 0 to 50 using CPython.')
