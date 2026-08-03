import { atom } from '@swarmica/recoil'

export const pageState = atom<number>({
    key: 'pageState',
    default: 1,
})