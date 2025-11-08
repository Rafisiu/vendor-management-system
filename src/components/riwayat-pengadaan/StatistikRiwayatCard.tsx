import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Trophy,
  XCircle,
  AlertTriangle,
  Clock,
  TrendingUp
} from 'lucide-react';
import { StatistikRiwayat } from '@/types/riwayat-pengadaan';

interface StatistikRiwayatCardProps {
  statistik: StatistikRiwayat;
}

const StatistikRiwayatCard: React.FC<StatistikRiwayatCardProps> = ({ statistik }) => {
  const winRate = statistik.totalPengadaan > 0 
    ? Math.round((statistik.menang / (statistik.menang + statistik.kalah)) * 100) 
    : 0;

  return (
    <div className="mb-6">
      <h3 className="font-medium text-gray-900 mb-4">💡 Statistik Ringkas</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Total */}
        <Card className="border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-800">Total Pengadaan Diikuti</p>
                <p className="text-2xl font-bold text-blue-900">{statistik.totalPengadaan}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        {/* Menang */}
        <Card className="border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-800">Menang</p>
                <p className="text-2xl font-bold text-green-900">{statistik.menang}</p>
              </div>
              <Trophy className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        {/* Kalah */}
        <Card className="border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-800">Kalah</p>
                <p className="text-2xl font-bold text-red-900">{statistik.kalah}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        {/* Batal */}
        <Card className="border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-800">Batal</p>
                <p className="text-2xl font-bold text-orange-900">{statistik.batal}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        {/* Win Rate */}
        <Card className="border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-800">Win Rate</p>
                <p className="text-2xl font-bold text-purple-900">{winRate}%</p>
              </div>
              <div className="text-2xl">🎯</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StatistikRiwayatCard;