export type ObjectType = {
    objectid: number,
    title: string,
    primaryimageurl?: string
}

export type ApiResponse<T> = {
    info: {
        totalrecordsperquery: number,
        totalrecords: number,
        pages: number,
        page: number,
        next?: string | null,
        prev?: string | null,
        responsetime: string
    },
    records: T[],
    aggregations?: any
}