import {useReducedMotion} from 'motion/react'

const params = new URLSearchParams(location.search)
export const stillMode = params.get('motion') === 'off' || params.get('still') === '1'
export function useStillMotion(){ return Boolean(useReducedMotion()) || stillMode }
