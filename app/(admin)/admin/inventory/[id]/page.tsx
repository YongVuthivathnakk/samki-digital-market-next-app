"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import {
  useDocument,
  useDocuments,
  useEditDocument,
  useDocumentProjection,
  type DocumentHandle,
} from "@sanity/sdk-react";
import { ArrowLeft, ExternalLink, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PublishButton,
  RevertButton,
  ImageUploader,
  DeleteButton,
} from "@/components/admin";
import { useTranslation } from "@/lib/i18n/context";

const SKIN_TYPES = [
  { value: "oily", key: "admin.skinType.oily" },
  { value: "dry", key: "admin.skinType.dry" },
  { value: "combination", key: "admin.skinType.combination" },
  { value: "sensitive", key: "admin.skinType.sensitive" },
  { value: "normal", key: "admin.skinType.normal" },
  { value: "all", key: "admin.skinType.all" },
];

const CONCERNS = [
  { value: "acne", key: "admin.concern.acne" },
  { value: "aging", key: "admin.concern.aging" },
  { value: "dark-spots", key: "admin.concern.darkSpots" },
  { value: "dryness", key: "admin.concern.dryness" },
  { value: "dullness", key: "admin.concern.dullness" },
  { value: "pores", key: "admin.concern.pores" },
  { value: "redness", key: "admin.concern.redness" },
  { value: "sun-protection", key: "admin.concern.sunProtection" },
  { value: "hydration", key: "admin.concern.hydration" },
];

// Field editor components
function NameEditor(handle: DocumentHandle) {
  const { data: name } = useDocument({ ...handle, path: "name" });
  const editName = useEditDocument({ ...handle, path: "name" });

  return (
    <Input
      value={(name as string) ?? ""}
      onChange={(e) => editName(e.target.value)}
      placeholder="Product name"
    />
  );
}

function SlugEditor(handle: DocumentHandle) {
  const { data: slug } = useDocument({ ...handle, path: "slug" });
  const editSlug = useEditDocument({ ...handle, path: "slug" });
  const slugValue = (slug as { current?: string })?.current ?? "";

  return (
    <Input
      value={slugValue}
      onChange={(e) => editSlug({ _type: "slug", current: e.target.value })}
      placeholder="product-slug"
    />
  );
}

function DescriptionEditor(handle: DocumentHandle) {
  const { data: description } = useDocument({ ...handle, path: "description" });
  const editDescription = useEditDocument({ ...handle, path: "description" });

  return (
    <Textarea
      value={(description as string) ?? ""}
      onChange={(e) => editDescription(e.target.value)}
      placeholder="Product description..."
      rows={4}
    />
  );
}

function PriceEditor(handle: DocumentHandle) {
  const { data: price } = useDocument({ ...handle, path: "price" });
  const editPrice = useEditDocument({ ...handle, path: "price" });

  return (
    <Input
      type="number"
      step="0.01"
      min="0"
      value={(price as number) ?? ""}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        editPrice(parseFloat(e.target.value) || 0)
      }
      placeholder="0.00"
    />
  );
}

function StockEditor(handle: DocumentHandle) {
  const { data: stock } = useDocument({ ...handle, path: "stock" });
  const editStock = useEditDocument({ ...handle, path: "stock" });

  return (
    <Input
      type="number"
      min="0"
      value={(stock as number) ?? 0}
      onChange={(e) => editStock(parseInt(e.target.value) || 0)}
      placeholder="0"
    />
  );
}

function SkinTypeEditor(handle: DocumentHandle) {
  const { data: skinType } = useDocument({ ...handle, path: "skinType" });
  const editSkinType = useEditDocument({ ...handle, path: "skinType" });
  const { t } = useTranslation();

  return (
    <Select
      value={(skinType as string) ?? ""}
      onValueChange={(value) => editSkinType(value)}
    >
      <SelectTrigger>
        <SelectValue placeholder={t("admin.productEditor.skinTypePlaceholder")} />
      </SelectTrigger>
      <SelectContent>
        {SKIN_TYPES.map((s) => (
          <SelectItem key={s.value} value={s.value}>
            {t(s.key)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function ConcernEditor(handle: DocumentHandle) {
  const { data: concern } = useDocument({ ...handle, path: "concern" });
  const editConcern = useEditDocument({ ...handle, path: "concern" });
  const { t } = useTranslation();

  return (
    <Select
      value={(concern as string) ?? ""}
      onValueChange={(value) => editConcern(value)}
    >
      <SelectTrigger>
        <SelectValue placeholder={t("admin.productEditor.concernPlaceholder")} />
      </SelectTrigger>
      <SelectContent>
        {CONCERNS.map((c) => (
          <SelectItem key={c.value} value={c.value}>
            {t(c.key)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function VolumeEditor(handle: DocumentHandle) {
  const { data: volume } = useDocument({ ...handle, path: "volume" });
  const editVolume = useEditDocument({ ...handle, path: "volume" });

  return (
    <Input
      value={(volume as string) ?? ""}
      onChange={(e) => editVolume(e.target.value)}
      placeholder='e.g., "50ml", "100ml"'
    />
  );
}

function IngredientsEditor(handle: DocumentHandle) {
  const { data: ingredients } = useDocument({ ...handle, path: "ingredients" });
  const editIngredients = useEditDocument({ ...handle, path: "ingredients" });

  return (
    <Textarea
      value={(ingredients as string) ?? ""}
      onChange={(e) => editIngredients(e.target.value)}
      placeholder="Key ingredients, e.g., Hyaluronic Acid, Niacinamide, Vitamin C"
      rows={3}
    />
  );
}

function FeaturedEditor(handle: DocumentHandle) {
  const { data: featured } = useDocument({ ...handle, path: "featured" });
  const editFeatured = useEditDocument({ ...handle, path: "featured" });

  return (
    <Switch
      checked={(featured as boolean) ?? false}
      onCheckedChange={(checked: boolean) => editFeatured(checked)}
    />
  );
}

interface CategoryProjection {
  title: string | null;
}

function CategorySelectItem(handle: DocumentHandle) {
  const { data } = useDocumentProjection<CategoryProjection>({
    ...handle,
    projection: `{ title }`,
  });

  return (
    <SelectItem key={handle.documentId} value={handle.documentId}>
      {data?.title ?? handle.documentId}
    </SelectItem>
  );
}

function CategoryEditor(handle: DocumentHandle) {
  const { data: category } = useDocument({ ...handle, path: "category" });
  const editCategory = useEditDocument({ ...handle, path: "category" });
  const { data: categories } = useDocuments({
    documentType: "category",
    orderings: [{ field: "title", direction: "asc" }],
  });
  const { t } = useTranslation();

  const currentRef = (category as { _ref?: string })?._ref ?? "";

  return (
    <Select
      value={currentRef}
      onValueChange={(value) =>
        editCategory({ _type: "reference", _ref: value })
      }
    >
      <SelectTrigger>
        <SelectValue placeholder={t("admin.productEditor.categoryPlaceholder")} />
      </SelectTrigger>
      <SelectContent>
        {categories?.map((categoryHandle) => (
          <CategorySelectItem
            key={categoryHandle.documentId}
            {...categoryHandle}
          />
        ))}
      </SelectContent>
    </Select>
  );
}



interface ProductSlugProjection {
  slug: {
    current: string;
  } | null;
}

function ProductStoreLink(handle: DocumentHandle) {
  const { data } = useDocumentProjection<ProductSlugProjection>({
    ...handle,
    projection: `{ slug }`,
  });
  const { t } = useTranslation();

  const slug = data?.slug?.current;

  if (!slug) return null;

  return (
    <Link
      href={`/products/${slug}`}
      target="_blank"
      className="flex items-center justify-center gap-1 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
    >
      {t("admin.productEditor.viewOnStore")}
      <ExternalLink className="h-3.5 w-3.5" />
    </Link>
  );
}

function ProductValidation({ handle }: { handle: DocumentHandle }) {
  const { data: name } = useDocument({ ...handle, path: "name" });
  const { data: slug } = useDocument({ ...handle, path: "slug" });
  const { data: price } = useDocument({ ...handle, path: "price" });
  const { data: category } = useDocument({ ...handle, path: "category" });
  const { data: images } = useDocument({ ...handle, path: "images" });
  const { t } = useTranslation();

  const warnings: string[] = [];
  if (!name || (name as string).trim() === "") warnings.push(t("admin.productEditor.validation.name"));
  const slugVal = (slug as { current?: string })?.current;
  if (!slugVal || slugVal.trim() === "") warnings.push(t("admin.productEditor.validation.slug"));
  if (!price || (price as number) <= 0) warnings.push(t("admin.productEditor.validation.price"));
  const catRef = (category as { _ref?: string })?._ref;
  if (!catRef) warnings.push(t("admin.productEditor.validation.category"));
  if (!images || (images as unknown[]).length === 0) warnings.push(t("admin.productEditor.validation.images"));

  if (warnings.length === 0) return null;

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div>
          <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
            {t("admin.productEditor.validation.title")}
          </p>
          <ul className="mt-1 list-inside list-disc space-y-0.5 text-sm text-amber-700 dark:text-amber-300">
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ProductDetailContent({ handle }: { handle: DocumentHandle }) {
  const { data: name } = useDocument({ ...handle, path: "name" });
  const { t } = useTranslation();

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-2xl">
            {(name as string) || t("admin.productEditor.newProduct")}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {t("admin.productEditor.subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DeleteButton handle={handle} />
          <Suspense fallback={null}>
            <RevertButton {...handle} />
          </Suspense>
          <Suspense fallback={null}>
            <PublishButton {...handle} />
          </Suspense>
        </div>
      </div>

      {/* Validation Warnings */}
      <Suspense fallback={null}>
        <ProductValidation handle={handle} />
      </Suspense>

      <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
        {/* Main Form */}
        <div className="space-y-6 lg:col-span-2">
          {/* Basic Info */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
            <h2 className="mb-4 font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.productEditor.basicInfo")}
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t("admin.productEditor.name")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <NameEditor {...handle} />
                </Suspense>
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">{t("admin.productEditor.slug")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <SlugEditor {...handle} />
                </Suspense>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">{t("admin.productEditor.description")}</Label>
                <Suspense fallback={<Skeleton className="h-24" />}>
                  <DescriptionEditor {...handle} />
                </Suspense>
              </div>
              <div className="space-y-2">
                <Label>{t("admin.productEditor.category")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <CategoryEditor {...handle} />
                </Suspense>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
            <h2 className="mb-4 font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.productEditor.pricingInventory")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">{t("admin.productEditor.price")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <PriceEditor {...handle} />
                </Suspense>
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">{t("admin.productEditor.stock")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <StockEditor {...handle} />
                </Suspense>
              </div>
            </div>
          </div>

          {/* Attributes */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
            <h2 className="mb-4 font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.productEditor.attributes")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>{t("admin.productEditor.skinType")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <SkinTypeEditor {...handle} />
                </Suspense>
              </div>
              <div className="space-y-2">
                <Label>{t("admin.productEditor.concern")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <ConcernEditor {...handle} />
                </Suspense>
              </div>
              <div className="space-y-2">
                <Label>{t("admin.productEditor.volume")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <VolumeEditor {...handle} />
                </Suspense>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>{t("admin.productEditor.ingredients")}</Label>
                <Suspense fallback={<Skeleton className="h-10" />}>
                  <IngredientsEditor {...handle} />
                </Suspense>
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
            <h2 className="mb-4 font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.productEditor.options")}
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    {t("admin.productEditor.featured")}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {t("admin.productEditor.featuredDesc")}
                  </p>
                </div>
                <Suspense fallback={<Skeleton className="h-6 w-11" />}>
                  <FeaturedEditor {...handle} />
                </Suspense>
              </div>

            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Image Upload */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
            <h2 className="mb-4 font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.productEditor.images")}
            </h2>
            <ImageUploader {...handle} />
            <div className="mt-4">
              <Suspense fallback={null}>
                <ProductStoreLink {...handle} />
              </Suspense>
            </div>
          </div>

          {/* Studio Link */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">
              {t("admin.common.advancedEditing")}
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              {t("admin.common.advancedEditingProductDesc")}
            </p>
            <Link
              href={`/studio/structure/product;${handle.documentId}`}
              target="_blank"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-zinc-900 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
            >
              {t("admin.common.openInStudio")}
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Skeleton className="h-7 w-48 sm:h-8" />
          <Skeleton className="mt-2 h-4 w-32" />
        </div>
        <Skeleton className="h-10 w-[140px]" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-80 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { t } = useTranslation();

  const handle: DocumentHandle = {
    documentId: id,
    documentType: "product",
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Back Link */}
      <Link
        href="/admin/inventory"
        className="inline-flex items-center text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t("admin.productEditor.backToInventory")}
      </Link>

      {/* Product Detail */}
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetailContent handle={handle} />
      </Suspense>
    </div>
  );
}
