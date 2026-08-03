import { atom } from '@swarmica/recoil'

export const searchState = atom<string>({
    key: 'searchState',
    default: 'Korea',
})