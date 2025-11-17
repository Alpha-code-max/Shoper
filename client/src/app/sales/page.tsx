"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/NavBar";

import { useSaleStore } from "../store/salesStore";
import SalesHeader from "../components/sales/SalesHeader";
import SalesStats from "../components/sales/SalesStats";
import SaleForm from "../components/sales/SaleForm";
import SearchBar from "../components/sales/SearchBar";
import SalesList from "../components/sales/SalesList";
import LoadingState from "../components/sales/LoadingState";
import ErrorState from "../components/sales/ErrorState";
import EmptyState from "../components/sales/EmptyState";

export default function SalesPage() {
  const { sales, loading, error, fetchSales, createSale, deleteSale } = useSaleStore();
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");

  const totalRevenue = sales.reduce((sum, s) => sum + (s.amount_paid || 0), 0);
  const filteredSales = sales.filter((s) =>
    s.product_name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetchSales();
  }, []);

  const handleSubmit = async (sale: any) => {
    setSubmitting(true);
    await createSale(sale);
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">

        <SalesHeader />

        <SalesStats salesCount={sales.length} totalRevenue={totalRevenue} />

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mt-6">

          {/* Form */}
          <div className="lg:col-span-1 sticky top-6">
            <SaleForm onSubmit={handleSubmit} submitting={submitting} />
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            {loading ? (
              <LoadingState />
            ) : error ? (
              <ErrorState error={error} retry={fetchSales} />
            ) : sales.length === 0 ? (
              <EmptyState onLoad={fetchSales} />
            ) : (
              <>
                <SearchBar search={search} setSearch={setSearch} fetchSales={fetchSales} />
                <SalesList sales={filteredSales} deleteSale={deleteSale} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
