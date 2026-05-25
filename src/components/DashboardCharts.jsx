import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#22d3ee", "#34d399", "#fbbf24", "#f87171"];

export function TaskStatusChart({ data }) {
  return (
    <div className="card h-72">
      <h3 className="mb-4 text-sm font-semibold text-dev-text">Task distribution</h3>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "#121820",
              border: "1px solid #1e2a3a",
              borderRadius: 8,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function WeeklyActivityChart({ data }) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const chartData = data.map((value, i) => ({ day: days[i], tasks: value }));

  return (
    <div className="card h-72">
      <h3 className="mb-4 text-sm font-semibold text-dev-text">Tasks created this week</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={chartData}>
          <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              background: "#121820",
              border: "1px solid #1e2a3a",
              borderRadius: 8,
            }}
          />
          <Bar dataKey="tasks" fill="#22d3ee" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
