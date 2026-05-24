"use client";
import { useQuery } from "@tanstack/react-query";
import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell, Legend } from "recharts";
import { analyticsApi } from "../../../../src/modules/admin/api/adminApi";
import { Card, CardBody } from "../../../../src/shared/components/Card";
import { Skeleton } from "../../../../src/shared/components/Skeleton";

const COLORS = ["#5b6cff", "#ff8a5b", "#5bbf76", "#f5b542", "#ec5b5b", "#9b5bff"];

export default function AnalyticsPage() {
  const now = new Date();
  const from = new Date(now.getTime() - 30 * 86400_000).toISOString().slice(0, 10);
  const to = now.toISOString().slice(0, 10);
  const revenue = useQuery({ queryKey: ["analytics", "revenue", from, to], queryFn: () => analyticsApi.revenue(from, to) });
  const statuses = useQuery({ queryKey: ["analytics", "orders-status"], queryFn: () => analyticsApi.ordersStatus() });

  const pieData = (statuses.data ?? []).map((row) => ({ name: row.status, value: row.count }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-[var(--color-fg-muted)] mt-1">Last 30 days · revenue and order breakdown.</p>
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6">
        <Card>
          <CardBody>
            <h3 className="font-semibold mb-4">Revenue trend</h3>
            {revenue.isLoading ? <Skeleton className="h-64" /> : (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenue.data ?? []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="date" stroke="var(--color-fg-muted)" tick={{ fontSize: 11 }} />
                    <YAxis stroke="var(--color-fg-muted)" tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                    <Line type="monotone" dataKey="amount" stroke="var(--color-primary)" strokeWidth={2.5} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h3 className="font-semibold mb-4">Orders by status</h3>
            {statuses.isLoading ? <Skeleton className="h-64" /> : (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={2}>
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
