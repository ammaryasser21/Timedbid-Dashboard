import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { TrendingUp, DollarSign, Users, Gavel } from 'lucide-react';
import { analyticsData } from '../data/analyticsData';

const formatNumber = (value: number) => new Intl.NumberFormat('ar-SA').format(value);
const formatPercent = (value: string) => `% ${value.replace('%', '')}`;

const Analytics: React.FC = () => {
  const { overview, bidActivity, categoryPerformance, userGrowth } = analyticsData;

  const CHART_COLORS = ['#d99e4c', '#78350f', '#f59e0b', '#451a03', '#a16207'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-real-background dark:bg-dark-real-background border border-foreground dark:border-dark-foreground rounded-lg shadow-lg">
          <p className="font-bold text-text dark:text-dark-text mb-2">{label}</p>
          {payload.map((pld: any, index: number) => (
            <div key={index} style={{ color: pld.fill || pld.stroke }}>
              {`${pld.name}: ${formatNumber(pld.value)}`}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0];
      const name = item?.name ?? '';
      const value = typeof item?.value === 'number' ? formatNumber(item.value) : item?.value;
      const percent = item?.percent ? `${Math.round(item.percent * 100)}%` : undefined;
      return (
        <div className="p-3 bg-real-background dark:bg-dark-real-background border border-foreground dark:border-dark-foreground rounded-lg shadow-lg">
          <p className="font-bold text-text dark:text-dark-text mb-1">{name}</p>
          <p className="text-primary">القيمة: {value}{percent ? ` — ${percent}` : ''}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text dark:text-dark-text ">التحليلات والتقارير</h1>
        <p className="mt-1 text-sm  text-text-secondary dark:text-dark-text-secondary ">
          تتبع الأداء والإحصائيات التفصيلية للمزادات والمستخدمين.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {overview.map((stat, index) => {
          const icons = [DollarSign, Gavel, TrendingUp, Gavel];
          const Icon = icons[index];
          
          return (
            <div key={stat.title} className="bg-real-background dark:bg-dark-real-background overflow-hidden shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
              <div className="flex items-start justify-between">
                <div>
                  <dt className="text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  truncate">
                    {stat.title}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-text dark:text-dark-text ">
                    {stat.value}
                  </dd>
                </div>
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className={`mt-4 text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
          <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">نشاط المزايدات الأسبوعي</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bidActivity} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--foreground-color)" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--secondary-text-color)' }} stroke="var(--foreground-color)" />
              <YAxis tick={{ fontSize: 12, fill: 'var(--secondary-text-color)' }} stroke="var(--foreground-color)" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--foreground-color)' }} />
              <Bar dataKey="bids" name="المزايدات" fill="#d99e4c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
          <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">أداء الفئات</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryPerformance} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} label={({ name, percent = 0 }) => `${(percent * 100).toFixed(0)}%`} >
                {categoryPerformance.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: '14px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
        <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">نمو المستخدمين</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={userGrowth} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--foreground-color)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--secondary-text-color)' }} stroke="var(--foreground-color)" />
            <YAxis tick={{ fontSize: 12, fill: 'var(--secondary-text-color)' }} stroke="var(--foreground-color)" />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--foreground-color)' , color: 'var(--primary-color)' }} />
            <Legend wrapperStyle={{ fontSize: '14px' }} />
            <Line type="monotone" dataKey="users" name="إجمالي المستخدمين" stroke="#d99e4c" strokeWidth={2} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="activeUsers" name="المستخدمون النشطون" stroke="#78350f" strokeWidth={2} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;