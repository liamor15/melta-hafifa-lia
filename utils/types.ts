export type Prettify<T> = {
    [K in keyof T]: T[K];
} & {};

export interface Unit {
    id: string,
    name: string,
    corp:  string,
    soldierCount: number,
    establishedAt: Date
}
export interface Car {
    id: string,
    brand: string,
    manufactureDate: Date,
    amount: number 
}
export interface Rent {
    id: string,
    rentingUnit: string,
    cost: number,
    dateOfRent: Date
}