"use client";

import { TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useTranslation } from "@/lib/i18n/context";

// ============================================
// Order Table Headers
// ============================================

interface TableHeaderColumn {
  key: string;
  className?: string;
}

const ORDER_TABLE_COLUMNS: TableHeaderColumn[] = [
  { key: "admin.table.order" },
  { key: "admin.table.customer", className: "hidden sm:table-cell" },
  { key: "admin.table.items", className: "hidden text-center md:table-cell" },
  { key: "admin.table.total", className: "hidden sm:table-cell" },
  { key: "admin.table.status", className: "text-center sm:text-left" },
  { key: "admin.table.date", className: "hidden md:table-cell" },
];

export function OrderTableHeader() {
  const { t } = useTranslation();
  return (
    <TableHeader>
      <TableRow>
        {ORDER_TABLE_COLUMNS.map((column) => (
          <TableHead key={column.key} className={column.className}>
            {t(column.key)}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}

// ============================================
// Product/Inventory Table Headers
// ============================================

const PRODUCT_TABLE_COLUMNS: TableHeaderColumn[] = [
  { key: "admin.table.image", className: "hidden w-16 sm:table-cell" },
  { key: "admin.table.product" },
  { key: "admin.table.price", className: "hidden w-28 md:table-cell" },
  { key: "admin.table.stock", className: "hidden w-28 md:table-cell" },
  { key: "admin.table.featured", className: "hidden w-16 lg:table-cell" },
  { key: "admin.table.actions", className: "hidden w-[140px] text-right sm:table-cell" },
];

export function ProductTableHeader() {
  const { t } = useTranslation();
  return (
    <TableHeader>
      <TableRow>
        {PRODUCT_TABLE_COLUMNS.map((column) => (
          <TableHead key={column.key} className={column.className}>
            {t(column.key)}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}
