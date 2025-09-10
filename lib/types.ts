export type Party = {
    name: string
    address1?: string
    address2?: string
    city?: string
    country?: string
    phone?: string
    email?: string
}

export type InvoiceItem = {
    id: string
    description: string
    qty: number
    rate: number
}

export type InvoiceMeta = {
    number: string
    issueDate: string // ISO
    dueDate: string // ISO
}

export type PaymentInfo = {
    instructions?: string
    payTo?: string
    paidAmount?: number
    paidDate?: string
}

export type InvoiceData = {
    from: Party
    to: Party
    items: InvoiceItem[]
    meta: InvoiceMeta
    payment: PaymentInfo
    logoUrl?: string
}
