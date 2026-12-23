import { z } from 'zod';
export declare const createCategorySchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    type: z.ZodEnum<["income", "expense"]>;
    color: z.ZodOptional<z.ZodString>;
    icon: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    type: "income" | "expense";
    description?: string | undefined;
    color?: string | undefined;
    icon?: string | undefined;
}, {
    name: string;
    type: "income" | "expense";
    description?: string | undefined;
    color?: string | undefined;
    icon?: string | undefined;
}>;
export declare const updateCategorySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    type: z.ZodOptional<z.ZodEnum<["income", "expense"]>>;
    color: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    icon: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    description?: string | undefined;
    type?: "income" | "expense" | undefined;
    color?: string | undefined;
    icon?: string | undefined;
}, {
    name?: string | undefined;
    description?: string | undefined;
    type?: "income" | "expense" | undefined;
    color?: string | undefined;
    icon?: string | undefined;
}>;
export declare const createTransactionSchema: z.ZodObject<{
    description: z.ZodString;
    amountCents: z.ZodNumber;
    type: z.ZodEnum<["income", "expense"]>;
    date: z.ZodString;
    categoryId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    description: string;
    type: "income" | "expense";
    date: string;
    amountCents: number;
    categoryId: string;
}, {
    description: string;
    type: "income" | "expense";
    date: string;
    amountCents: number;
    categoryId: string;
}>;
export declare const updateTransactionSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodString>;
    amountCents: z.ZodOptional<z.ZodNumber>;
    type: z.ZodOptional<z.ZodEnum<["income", "expense"]>>;
    date: z.ZodOptional<z.ZodString>;
    categoryId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    description?: string | undefined;
    type?: "income" | "expense" | undefined;
    date?: string | undefined;
    amountCents?: number | undefined;
    categoryId?: string | undefined;
}, {
    description?: string | undefined;
    type?: "income" | "expense" | undefined;
    date?: string | undefined;
    amountCents?: number | undefined;
    categoryId?: string | undefined;
}>;
export declare const summaryQuerySchema: z.ZodObject<{
    month: z.ZodString;
}, "strip", z.ZodTypeAny, {
    month: string;
}, {
    month: string;
}>;
//# sourceMappingURL=validators.d.ts.map