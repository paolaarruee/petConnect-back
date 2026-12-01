import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type CampaignModel = runtime.Types.Result.DefaultSelection<Prisma.$CampaignPayload>;
export type AggregateCampaign = {
    _count: CampaignCountAggregateOutputType | null;
    _avg: CampaignAvgAggregateOutputType | null;
    _sum: CampaignSumAggregateOutputType | null;
    _min: CampaignMinAggregateOutputType | null;
    _max: CampaignMaxAggregateOutputType | null;
};
export type CampaignAvgAggregateOutputType = {
    goalAmount: runtime.Decimal | null;
};
export type CampaignSumAggregateOutputType = {
    goalAmount: runtime.Decimal | null;
};
export type CampaignMinAggregateOutputType = {
    id: string | null;
    organizationId: string | null;
    title: string | null;
    description: string | null;
    goalAmount: runtime.Decimal | null;
    pixKey: string | null;
    status: string | null;
    createdAt: Date | null;
};
export type CampaignMaxAggregateOutputType = {
    id: string | null;
    organizationId: string | null;
    title: string | null;
    description: string | null;
    goalAmount: runtime.Decimal | null;
    pixKey: string | null;
    status: string | null;
    createdAt: Date | null;
};
export type CampaignCountAggregateOutputType = {
    id: number;
    organizationId: number;
    title: number;
    description: number;
    goalAmount: number;
    pixKey: number;
    status: number;
    createdAt: number;
    _all: number;
};
export type CampaignAvgAggregateInputType = {
    goalAmount?: true;
};
export type CampaignSumAggregateInputType = {
    goalAmount?: true;
};
export type CampaignMinAggregateInputType = {
    id?: true;
    organizationId?: true;
    title?: true;
    description?: true;
    goalAmount?: true;
    pixKey?: true;
    status?: true;
    createdAt?: true;
};
export type CampaignMaxAggregateInputType = {
    id?: true;
    organizationId?: true;
    title?: true;
    description?: true;
    goalAmount?: true;
    pixKey?: true;
    status?: true;
    createdAt?: true;
};
export type CampaignCountAggregateInputType = {
    id?: true;
    organizationId?: true;
    title?: true;
    description?: true;
    goalAmount?: true;
    pixKey?: true;
    status?: true;
    createdAt?: true;
    _all?: true;
};
export type CampaignAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignWhereInput;
    orderBy?: Prisma.CampaignOrderByWithRelationInput | Prisma.CampaignOrderByWithRelationInput[];
    cursor?: Prisma.CampaignWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CampaignCountAggregateInputType;
    _avg?: CampaignAvgAggregateInputType;
    _sum?: CampaignSumAggregateInputType;
    _min?: CampaignMinAggregateInputType;
    _max?: CampaignMaxAggregateInputType;
};
export type GetCampaignAggregateType<T extends CampaignAggregateArgs> = {
    [P in keyof T & keyof AggregateCampaign]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCampaign[P]> : Prisma.GetScalarType<T[P], AggregateCampaign[P]>;
};
export type CampaignGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignWhereInput;
    orderBy?: Prisma.CampaignOrderByWithAggregationInput | Prisma.CampaignOrderByWithAggregationInput[];
    by: Prisma.CampaignScalarFieldEnum[] | Prisma.CampaignScalarFieldEnum;
    having?: Prisma.CampaignScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CampaignCountAggregateInputType | true;
    _avg?: CampaignAvgAggregateInputType;
    _sum?: CampaignSumAggregateInputType;
    _min?: CampaignMinAggregateInputType;
    _max?: CampaignMaxAggregateInputType;
};
export type CampaignGroupByOutputType = {
    id: string;
    organizationId: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal;
    pixKey: string;
    status: string;
    createdAt: Date;
    _count: CampaignCountAggregateOutputType | null;
    _avg: CampaignAvgAggregateOutputType | null;
    _sum: CampaignSumAggregateOutputType | null;
    _min: CampaignMinAggregateOutputType | null;
    _max: CampaignMaxAggregateOutputType | null;
};
export type GetCampaignGroupByPayload<T extends CampaignGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CampaignGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CampaignGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CampaignGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CampaignGroupByOutputType[P]>;
}>>;
export type CampaignWhereInput = {
    AND?: Prisma.CampaignWhereInput | Prisma.CampaignWhereInput[];
    OR?: Prisma.CampaignWhereInput[];
    NOT?: Prisma.CampaignWhereInput | Prisma.CampaignWhereInput[];
    id?: Prisma.UuidFilter<"Campaign"> | string;
    organizationId?: Prisma.UuidFilter<"Campaign"> | string;
    title?: Prisma.StringFilter<"Campaign"> | string;
    description?: Prisma.StringFilter<"Campaign"> | string;
    goalAmount?: Prisma.DecimalFilter<"Campaign"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFilter<"Campaign"> | string;
    status?: Prisma.StringFilter<"Campaign"> | string;
    createdAt?: Prisma.DateTimeFilter<"Campaign"> | Date | string;
    organization?: Prisma.XOR<Prisma.OrganizationScalarRelationFilter, Prisma.OrganizationWhereInput>;
    donations?: Prisma.DonationListRelationFilter;
};
export type CampaignOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    organizationId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    goalAmount?: Prisma.SortOrder;
    pixKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    organization?: Prisma.OrganizationOrderByWithRelationInput;
    donations?: Prisma.DonationOrderByRelationAggregateInput;
};
export type CampaignWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.CampaignWhereInput | Prisma.CampaignWhereInput[];
    OR?: Prisma.CampaignWhereInput[];
    NOT?: Prisma.CampaignWhereInput | Prisma.CampaignWhereInput[];
    organizationId?: Prisma.UuidFilter<"Campaign"> | string;
    title?: Prisma.StringFilter<"Campaign"> | string;
    description?: Prisma.StringFilter<"Campaign"> | string;
    goalAmount?: Prisma.DecimalFilter<"Campaign"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFilter<"Campaign"> | string;
    status?: Prisma.StringFilter<"Campaign"> | string;
    createdAt?: Prisma.DateTimeFilter<"Campaign"> | Date | string;
    organization?: Prisma.XOR<Prisma.OrganizationScalarRelationFilter, Prisma.OrganizationWhereInput>;
    donations?: Prisma.DonationListRelationFilter;
}, "id">;
export type CampaignOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    organizationId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    goalAmount?: Prisma.SortOrder;
    pixKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.CampaignCountOrderByAggregateInput;
    _avg?: Prisma.CampaignAvgOrderByAggregateInput;
    _max?: Prisma.CampaignMaxOrderByAggregateInput;
    _min?: Prisma.CampaignMinOrderByAggregateInput;
    _sum?: Prisma.CampaignSumOrderByAggregateInput;
};
export type CampaignScalarWhereWithAggregatesInput = {
    AND?: Prisma.CampaignScalarWhereWithAggregatesInput | Prisma.CampaignScalarWhereWithAggregatesInput[];
    OR?: Prisma.CampaignScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CampaignScalarWhereWithAggregatesInput | Prisma.CampaignScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Campaign"> | string;
    organizationId?: Prisma.UuidWithAggregatesFilter<"Campaign"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Campaign"> | string;
    description?: Prisma.StringWithAggregatesFilter<"Campaign"> | string;
    goalAmount?: Prisma.DecimalWithAggregatesFilter<"Campaign"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringWithAggregatesFilter<"Campaign"> | string;
    status?: Prisma.StringWithAggregatesFilter<"Campaign"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Campaign"> | Date | string;
};
export type CampaignCreateInput = {
    id?: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
    organization: Prisma.OrganizationCreateNestedOneWithoutCampaignsInput;
    donations?: Prisma.DonationCreateNestedManyWithoutCampaignInput;
};
export type CampaignUncheckedCreateInput = {
    id?: string;
    organizationId: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
    donations?: Prisma.DonationUncheckedCreateNestedManyWithoutCampaignInput;
};
export type CampaignUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    organization?: Prisma.OrganizationUpdateOneRequiredWithoutCampaignsNestedInput;
    donations?: Prisma.DonationUpdateManyWithoutCampaignNestedInput;
};
export type CampaignUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    organizationId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    donations?: Prisma.DonationUncheckedUpdateManyWithoutCampaignNestedInput;
};
export type CampaignCreateManyInput = {
    id?: string;
    organizationId: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
};
export type CampaignUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CampaignUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    organizationId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CampaignListRelationFilter = {
    every?: Prisma.CampaignWhereInput;
    some?: Prisma.CampaignWhereInput;
    none?: Prisma.CampaignWhereInput;
};
export type CampaignOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CampaignCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    organizationId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    goalAmount?: Prisma.SortOrder;
    pixKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CampaignAvgOrderByAggregateInput = {
    goalAmount?: Prisma.SortOrder;
};
export type CampaignMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    organizationId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    goalAmount?: Prisma.SortOrder;
    pixKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CampaignMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    organizationId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    goalAmount?: Prisma.SortOrder;
    pixKey?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CampaignSumOrderByAggregateInput = {
    goalAmount?: Prisma.SortOrder;
};
export type CampaignScalarRelationFilter = {
    is?: Prisma.CampaignWhereInput;
    isNot?: Prisma.CampaignWhereInput;
};
export type CampaignCreateNestedManyWithoutOrganizationInput = {
    create?: Prisma.XOR<Prisma.CampaignCreateWithoutOrganizationInput, Prisma.CampaignUncheckedCreateWithoutOrganizationInput> | Prisma.CampaignCreateWithoutOrganizationInput[] | Prisma.CampaignUncheckedCreateWithoutOrganizationInput[];
    connectOrCreate?: Prisma.CampaignCreateOrConnectWithoutOrganizationInput | Prisma.CampaignCreateOrConnectWithoutOrganizationInput[];
    createMany?: Prisma.CampaignCreateManyOrganizationInputEnvelope;
    connect?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
};
export type CampaignUncheckedCreateNestedManyWithoutOrganizationInput = {
    create?: Prisma.XOR<Prisma.CampaignCreateWithoutOrganizationInput, Prisma.CampaignUncheckedCreateWithoutOrganizationInput> | Prisma.CampaignCreateWithoutOrganizationInput[] | Prisma.CampaignUncheckedCreateWithoutOrganizationInput[];
    connectOrCreate?: Prisma.CampaignCreateOrConnectWithoutOrganizationInput | Prisma.CampaignCreateOrConnectWithoutOrganizationInput[];
    createMany?: Prisma.CampaignCreateManyOrganizationInputEnvelope;
    connect?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
};
export type CampaignUpdateManyWithoutOrganizationNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignCreateWithoutOrganizationInput, Prisma.CampaignUncheckedCreateWithoutOrganizationInput> | Prisma.CampaignCreateWithoutOrganizationInput[] | Prisma.CampaignUncheckedCreateWithoutOrganizationInput[];
    connectOrCreate?: Prisma.CampaignCreateOrConnectWithoutOrganizationInput | Prisma.CampaignCreateOrConnectWithoutOrganizationInput[];
    upsert?: Prisma.CampaignUpsertWithWhereUniqueWithoutOrganizationInput | Prisma.CampaignUpsertWithWhereUniqueWithoutOrganizationInput[];
    createMany?: Prisma.CampaignCreateManyOrganizationInputEnvelope;
    set?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    disconnect?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    delete?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    connect?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    update?: Prisma.CampaignUpdateWithWhereUniqueWithoutOrganizationInput | Prisma.CampaignUpdateWithWhereUniqueWithoutOrganizationInput[];
    updateMany?: Prisma.CampaignUpdateManyWithWhereWithoutOrganizationInput | Prisma.CampaignUpdateManyWithWhereWithoutOrganizationInput[];
    deleteMany?: Prisma.CampaignScalarWhereInput | Prisma.CampaignScalarWhereInput[];
};
export type CampaignUncheckedUpdateManyWithoutOrganizationNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignCreateWithoutOrganizationInput, Prisma.CampaignUncheckedCreateWithoutOrganizationInput> | Prisma.CampaignCreateWithoutOrganizationInput[] | Prisma.CampaignUncheckedCreateWithoutOrganizationInput[];
    connectOrCreate?: Prisma.CampaignCreateOrConnectWithoutOrganizationInput | Prisma.CampaignCreateOrConnectWithoutOrganizationInput[];
    upsert?: Prisma.CampaignUpsertWithWhereUniqueWithoutOrganizationInput | Prisma.CampaignUpsertWithWhereUniqueWithoutOrganizationInput[];
    createMany?: Prisma.CampaignCreateManyOrganizationInputEnvelope;
    set?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    disconnect?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    delete?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    connect?: Prisma.CampaignWhereUniqueInput | Prisma.CampaignWhereUniqueInput[];
    update?: Prisma.CampaignUpdateWithWhereUniqueWithoutOrganizationInput | Prisma.CampaignUpdateWithWhereUniqueWithoutOrganizationInput[];
    updateMany?: Prisma.CampaignUpdateManyWithWhereWithoutOrganizationInput | Prisma.CampaignUpdateManyWithWhereWithoutOrganizationInput[];
    deleteMany?: Prisma.CampaignScalarWhereInput | Prisma.CampaignScalarWhereInput[];
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type CampaignCreateNestedOneWithoutDonationsInput = {
    create?: Prisma.XOR<Prisma.CampaignCreateWithoutDonationsInput, Prisma.CampaignUncheckedCreateWithoutDonationsInput>;
    connectOrCreate?: Prisma.CampaignCreateOrConnectWithoutDonationsInput;
    connect?: Prisma.CampaignWhereUniqueInput;
};
export type CampaignUpdateOneRequiredWithoutDonationsNestedInput = {
    create?: Prisma.XOR<Prisma.CampaignCreateWithoutDonationsInput, Prisma.CampaignUncheckedCreateWithoutDonationsInput>;
    connectOrCreate?: Prisma.CampaignCreateOrConnectWithoutDonationsInput;
    upsert?: Prisma.CampaignUpsertWithoutDonationsInput;
    connect?: Prisma.CampaignWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CampaignUpdateToOneWithWhereWithoutDonationsInput, Prisma.CampaignUpdateWithoutDonationsInput>, Prisma.CampaignUncheckedUpdateWithoutDonationsInput>;
};
export type CampaignCreateWithoutOrganizationInput = {
    id?: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
    donations?: Prisma.DonationCreateNestedManyWithoutCampaignInput;
};
export type CampaignUncheckedCreateWithoutOrganizationInput = {
    id?: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
    donations?: Prisma.DonationUncheckedCreateNestedManyWithoutCampaignInput;
};
export type CampaignCreateOrConnectWithoutOrganizationInput = {
    where: Prisma.CampaignWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignCreateWithoutOrganizationInput, Prisma.CampaignUncheckedCreateWithoutOrganizationInput>;
};
export type CampaignCreateManyOrganizationInputEnvelope = {
    data: Prisma.CampaignCreateManyOrganizationInput | Prisma.CampaignCreateManyOrganizationInput[];
    skipDuplicates?: boolean;
};
export type CampaignUpsertWithWhereUniqueWithoutOrganizationInput = {
    where: Prisma.CampaignWhereUniqueInput;
    update: Prisma.XOR<Prisma.CampaignUpdateWithoutOrganizationInput, Prisma.CampaignUncheckedUpdateWithoutOrganizationInput>;
    create: Prisma.XOR<Prisma.CampaignCreateWithoutOrganizationInput, Prisma.CampaignUncheckedCreateWithoutOrganizationInput>;
};
export type CampaignUpdateWithWhereUniqueWithoutOrganizationInput = {
    where: Prisma.CampaignWhereUniqueInput;
    data: Prisma.XOR<Prisma.CampaignUpdateWithoutOrganizationInput, Prisma.CampaignUncheckedUpdateWithoutOrganizationInput>;
};
export type CampaignUpdateManyWithWhereWithoutOrganizationInput = {
    where: Prisma.CampaignScalarWhereInput;
    data: Prisma.XOR<Prisma.CampaignUpdateManyMutationInput, Prisma.CampaignUncheckedUpdateManyWithoutOrganizationInput>;
};
export type CampaignScalarWhereInput = {
    AND?: Prisma.CampaignScalarWhereInput | Prisma.CampaignScalarWhereInput[];
    OR?: Prisma.CampaignScalarWhereInput[];
    NOT?: Prisma.CampaignScalarWhereInput | Prisma.CampaignScalarWhereInput[];
    id?: Prisma.UuidFilter<"Campaign"> | string;
    organizationId?: Prisma.UuidFilter<"Campaign"> | string;
    title?: Prisma.StringFilter<"Campaign"> | string;
    description?: Prisma.StringFilter<"Campaign"> | string;
    goalAmount?: Prisma.DecimalFilter<"Campaign"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFilter<"Campaign"> | string;
    status?: Prisma.StringFilter<"Campaign"> | string;
    createdAt?: Prisma.DateTimeFilter<"Campaign"> | Date | string;
};
export type CampaignCreateWithoutDonationsInput = {
    id?: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
    organization: Prisma.OrganizationCreateNestedOneWithoutCampaignsInput;
};
export type CampaignUncheckedCreateWithoutDonationsInput = {
    id?: string;
    organizationId: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
};
export type CampaignCreateOrConnectWithoutDonationsInput = {
    where: Prisma.CampaignWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignCreateWithoutDonationsInput, Prisma.CampaignUncheckedCreateWithoutDonationsInput>;
};
export type CampaignUpsertWithoutDonationsInput = {
    update: Prisma.XOR<Prisma.CampaignUpdateWithoutDonationsInput, Prisma.CampaignUncheckedUpdateWithoutDonationsInput>;
    create: Prisma.XOR<Prisma.CampaignCreateWithoutDonationsInput, Prisma.CampaignUncheckedCreateWithoutDonationsInput>;
    where?: Prisma.CampaignWhereInput;
};
export type CampaignUpdateToOneWithWhereWithoutDonationsInput = {
    where?: Prisma.CampaignWhereInput;
    data: Prisma.XOR<Prisma.CampaignUpdateWithoutDonationsInput, Prisma.CampaignUncheckedUpdateWithoutDonationsInput>;
};
export type CampaignUpdateWithoutDonationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    organization?: Prisma.OrganizationUpdateOneRequiredWithoutCampaignsNestedInput;
};
export type CampaignUncheckedUpdateWithoutDonationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    organizationId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CampaignCreateManyOrganizationInput = {
    id?: string;
    title: string;
    description: string;
    goalAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey: string;
    status: string;
    createdAt?: Date | string;
};
export type CampaignUpdateWithoutOrganizationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    donations?: Prisma.DonationUpdateManyWithoutCampaignNestedInput;
};
export type CampaignUncheckedUpdateWithoutOrganizationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    donations?: Prisma.DonationUncheckedUpdateManyWithoutCampaignNestedInput;
};
export type CampaignUncheckedUpdateManyWithoutOrganizationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    goalAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    pixKey?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CampaignCountOutputType = {
    donations: number;
};
export type CampaignCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    donations?: boolean | CampaignCountOutputTypeCountDonationsArgs;
};
export type CampaignCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignCountOutputTypeSelect<ExtArgs> | null;
};
export type CampaignCountOutputTypeCountDonationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DonationWhereInput;
};
export type CampaignSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    organizationId?: boolean;
    title?: boolean;
    description?: boolean;
    goalAmount?: boolean;
    pixKey?: boolean;
    status?: boolean;
    createdAt?: boolean;
    organization?: boolean | Prisma.OrganizationDefaultArgs<ExtArgs>;
    donations?: boolean | Prisma.Campaign$donationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CampaignCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["campaign"]>;
export type CampaignSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    organizationId?: boolean;
    title?: boolean;
    description?: boolean;
    goalAmount?: boolean;
    pixKey?: boolean;
    status?: boolean;
    createdAt?: boolean;
    organization?: boolean | Prisma.OrganizationDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["campaign"]>;
export type CampaignSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    organizationId?: boolean;
    title?: boolean;
    description?: boolean;
    goalAmount?: boolean;
    pixKey?: boolean;
    status?: boolean;
    createdAt?: boolean;
    organization?: boolean | Prisma.OrganizationDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["campaign"]>;
export type CampaignSelectScalar = {
    id?: boolean;
    organizationId?: boolean;
    title?: boolean;
    description?: boolean;
    goalAmount?: boolean;
    pixKey?: boolean;
    status?: boolean;
    createdAt?: boolean;
};
export type CampaignOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "organizationId" | "title" | "description" | "goalAmount" | "pixKey" | "status" | "createdAt", ExtArgs["result"]["campaign"]>;
export type CampaignInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    organization?: boolean | Prisma.OrganizationDefaultArgs<ExtArgs>;
    donations?: boolean | Prisma.Campaign$donationsArgs<ExtArgs>;
    _count?: boolean | Prisma.CampaignCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CampaignIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    organization?: boolean | Prisma.OrganizationDefaultArgs<ExtArgs>;
};
export type CampaignIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    organization?: boolean | Prisma.OrganizationDefaultArgs<ExtArgs>;
};
export type $CampaignPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Campaign";
    objects: {
        organization: Prisma.$OrganizationPayload<ExtArgs>;
        donations: Prisma.$DonationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        organizationId: string;
        title: string;
        description: string;
        goalAmount: runtime.Decimal;
        pixKey: string;
        status: string;
        createdAt: Date;
    }, ExtArgs["result"]["campaign"]>;
    composites: {};
};
export type CampaignGetPayload<S extends boolean | null | undefined | CampaignDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CampaignPayload, S>;
export type CampaignCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CampaignFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CampaignCountAggregateInputType | true;
};
export interface CampaignDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Campaign'];
        meta: {
            name: 'Campaign';
        };
    };
    findUnique<T extends CampaignFindUniqueArgs>(args: Prisma.SelectSubset<T, CampaignFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CampaignFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CampaignFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CampaignFindFirstArgs>(args?: Prisma.SelectSubset<T, CampaignFindFirstArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CampaignFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CampaignFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CampaignFindManyArgs>(args?: Prisma.SelectSubset<T, CampaignFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CampaignCreateArgs>(args: Prisma.SelectSubset<T, CampaignCreateArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CampaignCreateManyArgs>(args?: Prisma.SelectSubset<T, CampaignCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CampaignCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CampaignCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CampaignDeleteArgs>(args: Prisma.SelectSubset<T, CampaignDeleteArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CampaignUpdateArgs>(args: Prisma.SelectSubset<T, CampaignUpdateArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CampaignDeleteManyArgs>(args?: Prisma.SelectSubset<T, CampaignDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CampaignUpdateManyArgs>(args: Prisma.SelectSubset<T, CampaignUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CampaignUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CampaignUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CampaignUpsertArgs>(args: Prisma.SelectSubset<T, CampaignUpsertArgs<ExtArgs>>): Prisma.Prisma__CampaignClient<runtime.Types.Result.GetResult<Prisma.$CampaignPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CampaignCountArgs>(args?: Prisma.Subset<T, CampaignCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CampaignCountAggregateOutputType> : number>;
    aggregate<T extends CampaignAggregateArgs>(args: Prisma.Subset<T, CampaignAggregateArgs>): Prisma.PrismaPromise<GetCampaignAggregateType<T>>;
    groupBy<T extends CampaignGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CampaignGroupByArgs['orderBy'];
    } : {
        orderBy?: CampaignGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CampaignGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCampaignGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CampaignFieldRefs;
}
export interface Prisma__CampaignClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    organization<T extends Prisma.OrganizationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrganizationDefaultArgs<ExtArgs>>): Prisma.Prisma__OrganizationClient<runtime.Types.Result.GetResult<Prisma.$OrganizationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    donations<T extends Prisma.Campaign$donationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Campaign$donationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CampaignFieldRefs {
    readonly id: Prisma.FieldRef<"Campaign", 'String'>;
    readonly organizationId: Prisma.FieldRef<"Campaign", 'String'>;
    readonly title: Prisma.FieldRef<"Campaign", 'String'>;
    readonly description: Prisma.FieldRef<"Campaign", 'String'>;
    readonly goalAmount: Prisma.FieldRef<"Campaign", 'Decimal'>;
    readonly pixKey: Prisma.FieldRef<"Campaign", 'String'>;
    readonly status: Prisma.FieldRef<"Campaign", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Campaign", 'DateTime'>;
}
export type CampaignFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    where: Prisma.CampaignWhereUniqueInput;
};
export type CampaignFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    where: Prisma.CampaignWhereUniqueInput;
};
export type CampaignFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    where?: Prisma.CampaignWhereInput;
    orderBy?: Prisma.CampaignOrderByWithRelationInput | Prisma.CampaignOrderByWithRelationInput[];
    cursor?: Prisma.CampaignWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CampaignScalarFieldEnum | Prisma.CampaignScalarFieldEnum[];
};
export type CampaignFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    where?: Prisma.CampaignWhereInput;
    orderBy?: Prisma.CampaignOrderByWithRelationInput | Prisma.CampaignOrderByWithRelationInput[];
    cursor?: Prisma.CampaignWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CampaignScalarFieldEnum | Prisma.CampaignScalarFieldEnum[];
};
export type CampaignFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    where?: Prisma.CampaignWhereInput;
    orderBy?: Prisma.CampaignOrderByWithRelationInput | Prisma.CampaignOrderByWithRelationInput[];
    cursor?: Prisma.CampaignWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CampaignScalarFieldEnum | Prisma.CampaignScalarFieldEnum[];
};
export type CampaignCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampaignCreateInput, Prisma.CampaignUncheckedCreateInput>;
};
export type CampaignCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CampaignCreateManyInput | Prisma.CampaignCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CampaignCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    data: Prisma.CampaignCreateManyInput | Prisma.CampaignCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CampaignIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CampaignUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampaignUpdateInput, Prisma.CampaignUncheckedUpdateInput>;
    where: Prisma.CampaignWhereUniqueInput;
};
export type CampaignUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CampaignUpdateManyMutationInput, Prisma.CampaignUncheckedUpdateManyInput>;
    where?: Prisma.CampaignWhereInput;
    limit?: number;
};
export type CampaignUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampaignUpdateManyMutationInput, Prisma.CampaignUncheckedUpdateManyInput>;
    where?: Prisma.CampaignWhereInput;
    limit?: number;
    include?: Prisma.CampaignIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CampaignUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    where: Prisma.CampaignWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampaignCreateInput, Prisma.CampaignUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CampaignUpdateInput, Prisma.CampaignUncheckedUpdateInput>;
};
export type CampaignDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
    where: Prisma.CampaignWhereUniqueInput;
};
export type CampaignDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampaignWhereInput;
    limit?: number;
};
export type Campaign$donationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DonationSelect<ExtArgs> | null;
    omit?: Prisma.DonationOmit<ExtArgs> | null;
    include?: Prisma.DonationInclude<ExtArgs> | null;
    where?: Prisma.DonationWhereInput;
    orderBy?: Prisma.DonationOrderByWithRelationInput | Prisma.DonationOrderByWithRelationInput[];
    cursor?: Prisma.DonationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DonationScalarFieldEnum | Prisma.DonationScalarFieldEnum[];
};
export type CampaignDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampaignSelect<ExtArgs> | null;
    omit?: Prisma.CampaignOmit<ExtArgs> | null;
    include?: Prisma.CampaignInclude<ExtArgs> | null;
};
