import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { HygieneTrend } from '@/types';
import { useTheme } from '@/hooks/useTheme';

interface HygieneChartProps {
  data: HygieneTrend[];
}

export const HygieneChart = ({ data }: HygieneChartProps) => {
  const { isDark } = useTheme();

  const formattedData = data.map((d) => ({
    ...d,
    date: new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  }));

  return (
    <div className="glass-card p-5">
      <h3 className="font-semibold font-display mb-4">Weekly Hygiene Trend</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={formattedData}>
            <defs>
              <linearGradient id="hygieneGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#243b53' : '#e2e8f0'} />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: isDark ? '#829ab1' : '#64748b' }} />
            <YAxis domain={[0, 10]} tick={{ fontSize: 12, fill: isDark ? '#829ab1' : '#64748b' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#102a43' : '#ffffff',
                border: `1px solid ${isDark ? '#243b53' : '#e2e8f0'}`,
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
              labelStyle={{ color: isDark ? '#f0f4f8' : '#0f172a', fontWeight: 600 }}
            />
            <Area
              type="monotone"
              dataKey="averageScore"
              stroke="#f97316"
              strokeWidth={3}
              fill="url(#hygieneGradient)"
              dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#f97316', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
