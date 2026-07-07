"use client";

import { useEffect, useRef, useState } from "react";

import { getDashboard } from "@/lib/api";

import Hero from "@/components/Hero/Hero";
import Stats from "@/components/Stats/Stats";
import StreamTable from "@/components/Tables/StreamTable";
import Footer from "@/components/Footer/Footer";

import HeroSkeleton from "@/components/Skeleton/HeroSkeleton";
import StatsSkeleton from "@/components/Skeleton/StatsSkeleton";
import TableSkeleton from "@/components/Skeleton/TableSkeleton";

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState("");

  const [dashboardData, setDashboardData] = useState(null);

  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");

  const firstLoad = useRef(true);

  // Cache setiap tanggal yang pernah diambil
  const cache = useRef({});

  useEffect(() => {
    async function fetchDashboard() {
      try {
        setError("");

        // ===============================
        // Cek cache
        // ===============================
        if (
          selectedDate &&
          cache.current[selectedDate]
        ) {
          setDashboardData(
            cache.current[selectedDate]
          );

          return;
        }

        if (firstLoad.current) {
          setLoading(true);
        } else {
          setRefreshing(true);
        }

        const data = await getDashboard(
          selectedDate || null
        );

        // Simpan ke cache
        const key =
          data.selectedDate || selectedDate || data.lastUpdate;

        cache.current[key] = data;

        setDashboardData(data);

        // Pertama kali buka
        // otomatis gunakan tanggal terbaru
        if (
          firstLoad.current &&
          !selectedDate &&
          data.lastUpdate
        ) {
          setSelectedDate(data.lastUpdate);
        }
      } catch (err) {
        console.error(err);

        setError("Failed to fetch data.");
      } finally {
        setLoading(false);

        setRefreshing(false);

        firstLoad.current = false;
      }
    }

    fetchDashboard();
  }, [selectedDate]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 lg:px-8">
          <HeroSkeleton />
          <StatsSkeleton />
          <TableSkeleton />
          <TableSkeleton />
          <TableSkeleton />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950">
        <p className="text-red-400">
          {error}
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 lg:px-8">
        <Hero
          dashboard={dashboardData}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          refreshing={refreshing}
          minDate="14/06/2026"
          maxDate={dashboardData?.lastUpdate}
        />

        <Stats
          overview={dashboardData?.overview}
        />

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <StreamTable
            title="Eunoia"
            cover="/covers/eunoia/eunoia.jpg"
            data={dashboardData?.catalogs?.eunoia}
          />

          <StreamTable
            title="Singles"
            cover="/covers/singles/kagum.jpg"
            data={dashboardData?.catalogs?.singles}
          />
        </div>

        <div className="mt-6">
          <StreamTable
            title="Collaborations"
            cover="/covers/collaborations/janji-kita.jpg"
            data={
              dashboardData?.catalogs?.collaborations
            }
          />
        </div>

        <Footer
          lastUpdate={dashboardData?.lastUpdate}
        />
      </div>
    </main>
  );
}