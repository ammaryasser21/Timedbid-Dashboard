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
import { Gavel, Users, DollarSign, TrendingUp, Award } from 'lucide-react';
import { dashboardData } from '../data/dashboardData';

const formatCurrency = (value: number) => new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
const formatNumber = (value: number) => new Intl.NumberFormat('ar-SA').format(value);

const Dashboard: React.FC = () => {
  const { stats, revenueData, auctionStatusData, recentActivities } = dashboardData;
  
  const PIE_CHART_COLORS = ['#d99e4c', '#78350f', '#f59e0b', '#451a03'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-real-background dark:bg-dark-real-background border border-foreground dark:border-dark-foreground rounded-md shadow-lg">
          <p className="label font-bold text-text dark:text-dark-text">{`${label}`}</p>
          <p className="intro text-primary">{`${payload[0].name} : ${formatCurrency(payload[0].value)}`}</p>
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
      return (
        <div className="p-2 bg-real-background dark:bg-dark-real-background border border-foreground dark:border-dark-foreground rounded-md shadow-lg">
          <p className="label font-bold text-text dark:text-dark-text">{name}</p>
          <p className="intro text-primary">القيمة: {value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const icons = [Gavel, Users, DollarSign, TrendingUp];
          const Icon = icons[index];
          
          return (
            <div key={stat.name} className="bg-real-background dark:bg-dark-real-background overflow-hidden shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="mr-4 flex-1">
                  <dt className="text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  dark:text-dark-text-secondary truncate">
                    {stat.name}
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-text dark:text-dark-text ">
                    {stat.name.includes('رس') ? formatCurrency(stat.value) : formatNumber(stat.value)}
                  </dd>
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={`font-medium ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change >= 0 ? '▲' : '▼'} {Math.abs(stat.change)}%
                </span>
                <span className=" text-text-secondary dark:text-dark-text-secondary  mr-2">عن الشهر الماضي</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Revenue Chart (takes more space) */}
        <div className="lg:col-span-3 bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
          <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">الإيرادات الشهرية</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--foreground-color)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--secondary-text-color)' }} stroke="var(--foreground-color)" />
              <YAxis tickFormatter={(value) => formatCurrency(value as number)} tick={{ fontSize: 12, fill: 'var(--secondary-text-color)' }} stroke="var(--foreground-color)" />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="revenue" name="الإيرادات" stroke="var(--primary-color)" strokeWidth={2} dot={{ r: 4, fill: 'var(--primary-color)' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
          <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">حالة المزادات</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={auctionStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} labelLine={false} label={({ name, percent = 0 }) => `${(percent * 100).toFixed(0)}%`}>
                {auctionStatusData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: '14px', color: 'var(--primary-color)' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground">
        <div className="p-6">
          <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">النشاطات الأخيرة</h3>
          <ul className="divide-y divide-foreground dark:divide-dark-foreground">
            {recentActivities.map((activity, index) => {
              const icons = { bid: Award, user: Users, auction: Gavel };
              const Icon = icons[activity.type as keyof typeof icons];
              
              return (
                <li key={index} className="flex items-center justify-between py-4">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <div className="flex-shrink-0 w-10 h-10 bg-background dark:bg-dark-background rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5  text-text-secondary dark:text-dark-text-secondary " />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text dark:text-dark-text">{activity.description}</p>
                      <p className="text-xs  text-text-secondary dark:text-dark-text-secondary ">{activity.time}</p>
                    </div>
                  </div>
                  {activity.amount && (
                    <span className="text-sm font-medium text-primary">
                      {formatCurrency(activity.amount)}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;