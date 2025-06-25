
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react';

interface PerformanceBudget {
  metric: string;
  current: number;
  budget: number;
  unit: string;
  status: 'pass' | 'warn' | 'fail';
  icon: React.ReactNode;
}

const PerformanceBudget = () => {
  const [budgets, setBudgets] = useState<PerformanceBudget[]>([]);

  useEffect(() => {
    // Simulation des métriques de performance budget
    const mockBudgets: PerformanceBudget[] = [
      {
        metric: 'Bundle Size (Gzipped)',
        current: 350,
        budget: 500,
        unit: 'KB',
        status: 'pass',
        icon: <Zap className="w-4 h-4" />
      },
      {
        metric: 'First Contentful Paint',
        current: 1.2,
        budget: 1.5,
        unit: 's',
        status: 'pass',
        icon: <Clock className="w-4 h-4" />
      },
      {
        metric: 'Largest Contentful Paint',
        current: 2.8,
        budget: 2.5,
        unit: 's',
        status: 'warn',
        icon: <Clock className="w-4 h-4" />
      },
      {
        metric: 'Cumulative Layout Shift',
        current: 0.05,
        budget: 0.1,
        unit: '',
        status: 'pass',
        icon: <CheckCircle className="w-4 h-4" />
      },
      {
        metric: 'First Input Delay',
        current: 45,
        budget: 100,
        unit: 'ms',
        status: 'pass',
        icon: <Clock className="w-4 h-4" />
      },
      {
        metric: 'Time to Interactive',
        current: 3.2,
        budget: 3.0,
        unit: 's',
        status: 'fail',
        icon: <AlertCircle className="w-4 h-4" />
      }
    ];

    setBudgets(mockBudgets);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass': return 'bg-green-500';
      case 'warn': return 'bg-yellow-500';
      case 'fail': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pass': return 'Within Budget';
      case 'warn': return 'Close to Limit';
      case 'fail': return 'Over Budget';
      default: return 'Unknown';
    }
  };

  const getProgressValue = (current: number, budget: number) => {
    return Math.min((current / budget) * 100, 100);
  };

  const passedBudgets = budgets.filter(b => b.status === 'pass').length;
  const totalBudgets = budgets.length;
  const overallScore = (passedBudgets / totalBudgets) * 100;

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-[#FFF8F0]">
          <span>Performance Budget</span>
          <Badge className={`${overallScore >= 80 ? 'bg-green-500' : overallScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
            {overallScore.toFixed(0)}% Passed
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Score global */}
        <div className="p-4 bg-gray-700 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-300">Overall Performance Score</span>
            <span className="font-semibold text-[#F6B800]">{overallScore.toFixed(0)}/100</span>
          </div>
          <Progress value={overallScore} className="h-2" />
          <div className="text-sm text-gray-400 mt-1">
            {passedBudgets} of {totalBudgets} budgets within limits
          </div>
        </div>

        {/* Détail des budgets */}
        <div className="space-y-3">
          {budgets.map((budget, index) => (
            <div key={index} className="p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {budget.icon}
                  <span className="text-[#FFF8F0] font-medium">{budget.metric}</span>
                </div>
                <Badge 
                  className={`${getStatusColor(budget.status)} text-white text-xs`}
                >
                  {getStatusText(budget.status)}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300 text-sm">
                  {budget.current}{budget.unit} / {budget.budget}{budget.unit}
                </span>
                <span className="text-xs text-gray-400">
                  {getProgressValue(budget.current, budget.budget).toFixed(0)}%
                </span>
              </div>
              
              <Progress 
                value={getProgressValue(budget.current, budget.budget)} 
                className="h-1"
              />
              
              {budget.status === 'fail' && (
                <div className="text-xs text-red-400 mt-1">
                  Over budget by {(budget.current - budget.budget).toFixed(1)}{budget.unit}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Recommandations */}
        <div className="p-3 bg-gray-700 rounded-lg">
          <h4 className="font-medium text-[#FFF8F0] mb-2">Optimization Recommendations</h4>
          <div className="text-sm text-gray-300 space-y-1">
            {budgets.filter(b => b.status !== 'pass').map((budget, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1 h-1 bg-[#F6B800] rounded-full mt-2 flex-shrink-0" />
                <span>
                  Optimize {budget.metric.toLowerCase()} - currently {budget.current}{budget.unit}, 
                  target: {budget.budget}{budget.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PerformanceBudget;
