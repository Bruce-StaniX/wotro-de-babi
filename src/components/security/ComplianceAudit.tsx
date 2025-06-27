
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileCheck, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Download,
  RefreshCw,
  Scale,
  Database,
  Users,
  Lock
} from 'lucide-react';
import { toast } from 'sonner';

interface ComplianceCheck {
  id: string;
  category: 'rgpd' | 'security' | 'data' | 'access';
  title: string;
  description: string;
  status: 'compliant' | 'non_compliant' | 'partial' | 'checking';
  severity: 'low' | 'medium' | 'high' | 'critical';
  lastCheck: string;
  recommendation?: string;
}

interface AuditReport {
  id: string;
  date: string;
  score: number;
  totalChecks: number;
  compliantChecks: number;
  issues: number;
  status: 'completed' | 'in_progress' | 'scheduled';
}

export const ComplianceAudit = () => {
  const [complianceChecks, setComplianceChecks] = useState<ComplianceCheck[]>([
    {
      id: '1',
      category: 'rgpd',
      title: 'Droit à l\'effacement (Art. 17 RGPD / Loi 2013-450)',
      description: 'Vérification de l\'implémentation du droit à l\'oubli',
      status: 'compliant',
      severity: 'high',
      lastCheck: '2024-12-15T10:00:00Z',
      recommendation: 'Système automatisé opérationnel'
    },
    {
      id: '2',
      category: 'security',
      title: 'Chiffrement des données au repos (AES-256)',
      description: 'Vérification du chiffrement AES-256 pour toutes les données sensibles',
      status: 'compliant',
      severity: 'critical',
      lastCheck: '2024-12-15T10:00:00Z'
    },
    {
      id: '3',
      category: 'data',
      title: 'Minimisation des données personnelles',
      description: 'Collecte et traitement minimal des données selon la finalité',
      status: 'partial',
      severity: 'medium',
      lastCheck: '2024-12-15T10:00:00Z',
      recommendation: 'Revoir les formulaires de collecte'
    },
    {
      id: '4',
      category: 'access',
      title: 'Contrôle d\'accès basé sur les rôles (RBAC)',
      description: 'Vérification des permissions et rôles utilisateurs',
      status: 'compliant',
      severity: 'high',
      lastCheck: '2024-12-15T10:00:00Z'
    },
    {
      id: '5',
      category: 'rgpd',
      title: 'Consentement explicite utilisateurs',
      description: 'Mécanisme de consentement conforme RGPD',
      status: 'non_compliant',
      severity: 'high',
      lastCheck: '2024-12-15T10:00:00Z',
      recommendation: 'Implémenter un système de consentement granulaire'
    }
  ]);

  const [auditReports] = useState<AuditReport[]>([
    {
      id: '1',
      date: '2024-12-15',
      score: 85,
      totalChecks: 25,
      compliantChecks: 20,
      issues: 3,
      status: 'completed'
    },
    {
      id: '2',
      date: '2024-11-15',
      score: 78,
      totalChecks: 25,
      compliantChecks: 18,
      issues: 5,
      status: 'completed'
    }
  ]);

  const [isRunningAudit, setIsRunningAudit] = useState(false);
  const [auditProgress, setAuditProgress] = useState(0);

  const runComplianceAudit = async () => {
    setIsRunningAudit(true);
    setAuditProgress(0);
    
    // Simulation d'un audit automatisé
    const totalSteps = complianceChecks.length;
    
    for (let i = 0; i < totalSteps; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAuditProgress(((i + 1) / totalSteps) * 100);
      
      // Mettre à jour le statut de vérification
      setComplianceChecks(prev => prev.map((check, index) => 
        index === i ? { ...check, status: 'checking' } : check
      ));
      
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simuler le résultat de la vérification
      const statuses: ComplianceCheck['status'][] = ['compliant', 'partial', 'non_compliant'];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      
      setComplianceChecks(prev => prev.map((check, index) => 
        index === i ? { 
          ...check, 
          status: randomStatus,
          lastCheck: new Date().toISOString()
        } : check
      ));
    }
    
    setIsRunningAudit(false);
    toast.success('Audit de conformité terminé');
  };

  const generateComplianceReport = () => {
    toast.success('Rapport de conformité généré et téléchargé');
  };

  const getStatusColor = (status: ComplianceCheck['status']) => {
    switch (status) {
      case 'compliant': return 'bg-green-500';
      case 'partial': return 'bg-yellow-500';
      case 'non_compliant': return 'bg-red-500';
      case 'checking': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: ComplianceCheck['status']) => {
    switch (status) {
      case 'compliant': return <CheckCircle className="w-4 h-4" />;
      case 'partial': return <AlertTriangle className="w-4 h-4" />;
      case 'non_compliant': return <AlertTriangle className="w-4 h-4" />;
      case 'checking': return <Clock className="w-4 h-4 animate-pulse" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getCategoryIcon = (category: ComplianceCheck['category']) => {
    switch (category) {
      case 'rgpd': return <Scale className="w-4 h-4" />;
      case 'security': return <Shield className="w-4 h-4" />;
      case 'data': return <Database className="w-4 h-4" />;
      case 'access': return <Users className="w-4 h-4" />;
      default: return <FileCheck className="w-4 h-4" />;
    }
  };

  const overallScore = Math.round(
    (complianceChecks.filter(c => c.status === 'compliant').length / complianceChecks.length) * 100
  );

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-[#F6B800] flex items-center">
                <FileCheck className="w-5 h-5 mr-2" />
                Audit de Conformité Automatisé
              </CardTitle>
              <CardDescription className="text-gray-400">
                Conformité RGPD et Loi ivoirienne 2013-450
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                onClick={runComplianceAudit}
                disabled={isRunningAudit}
                className="bg-[#F6B800] hover:bg-[#E5A700] text-black"
              >
                {isRunningAudit ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Audit en cours...
                  </>
                ) : (
                  <>
                    <FileCheck className="w-4 h-4 mr-2" />
                    Lancer Audit
                  </>
                )}
              </Button>
              <Button
                onClick={generateComplianceReport}
                variant="outline"
                className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
              >
                <Download className="w-4 h-4 mr-2" />
                Rapport
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Score de conformité global */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#F6B800] mb-1">{overallScore}%</div>
              <p className="text-sm text-gray-400">Score Global</p>
              <Progress value={overallScore} className="mt-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-sm text-gray-400">Conformes</p>
                <p className="text-2xl font-bold text-white">
                  {complianceChecks.filter(c => c.status === 'compliant').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              <div>
                <p className="text-sm text-gray-400">Partiels</p>
                <p className="text-2xl font-bold text-white">
                  {complianceChecks.filter(c => c.status === 'partial').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-sm text-gray-400">Non-conformes</p>
                <p className="text-2xl font-bold text-white">
                  {complianceChecks.filter(c => c.status === 'non_compliant').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {isRunningAudit && (
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <RefreshCw className="w-5 h-5 animate-spin text-[#F6B800]" />
              <div className="flex-1">
                <p className="text-sm text-white font-medium">Audit en cours...</p>
                <Progress value={auditProgress} className="mt-2" />
              </div>
              <span className="text-sm text-gray-400">{Math.round(auditProgress)}%</span>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="checks" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 bg-gray-800">
          <TabsTrigger value="checks" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Vérifications
          </TabsTrigger>
          <TabsTrigger value="reports" className="text-gray-300 data-[state=active]:text-[#F6B800]">
            Historique
          </TabsTrigger>
        </TabsList>

        <TabsContent value="checks" className="space-y-4">
          <div className="space-y-3">
            {complianceChecks.map((check) => (
              <Card key={check.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {getCategoryIcon(check.category)}
                      <span className="font-medium text-white">{check.title}</span>
                      <Badge className={`${getStatusColor(check.status)} text-white border-0`}>
                        {getStatusIcon(check.status)}
                        {check.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                    <Badge variant={check.severity === 'critical' ? 'destructive' : 'secondary'}>
                      {check.severity.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-gray-300 mb-2">{check.description}</p>
                  
                  {check.recommendation && (
                    <div className="bg-gray-900 p-3 rounded-lg mb-2">
                      <p className="text-sm text-yellow-300">
                        <strong>Recommandation:</strong> {check.recommendation}
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Catégorie: {check.category.toUpperCase()}</span>
                    <span>Dernière vérification: {new Date(check.lastCheck).toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="space-y-4">
            {auditReports.map((report) => (
              <Card key={report.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-white">Audit du {report.date}</h3>
                    <Badge className={report.score >= 80 ? 'bg-green-500' : 'bg-yellow-500'}>
                      {report.score}% de conformité
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Vérifications totales:</span>
                      <p className="text-white font-medium">{report.totalChecks}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Conformes:</span>
                      <p className="text-white font-medium">{report.compliantChecks}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Problèmes:</span>
                      <p className="text-white font-medium">{report.issues}</p>
                    </div>
                  </div>
                  
                  <Progress value={report.score} className="mt-3" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
