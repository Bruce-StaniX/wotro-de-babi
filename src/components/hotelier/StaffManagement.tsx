
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Clock, CheckSquare, AlertCircle, Star, Calendar, Phone } from 'lucide-react';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  status: 'available' | 'busy' | 'offline';
  rating: number;
  tasksCompleted: number;
  phone: string;
  shift: string;
}

interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  hotel: string;
  room: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  dueTime: string;
  estimatedDuration: number;
}

const StaffManagement = () => {
  const [staff, setStaff] = useState<StaffMember[]>([
    {
      id: '1',
      name: 'Marie Kouassi',
      role: 'Responsable nettoyage',
      status: 'available',
      rating: 4.8,
      tasksCompleted: 156,
      phone: '+225 07 12 34 56 78',
      shift: '08h - 16h'
    },
    {
      id: '2',
      name: 'Jean Koffi',
      role: 'Agent d\'entretien',
      status: 'busy',
      rating: 4.6,
      tasksCompleted: 123,
      phone: '+225 05 98 76 54 32',
      shift: '14h - 22h'
    },
    {
      id: '3',
      name: 'Fatou Traoré',
      role: 'Femme de ménage',
      status: 'available',
      rating: 4.9,
      tasksCompleted: 89,
      phone: '+225 01 23 45 67 89',
      shift: '06h - 14h'
    }
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Nettoyage complet chambre 205',
      description: 'Nettoyage après départ client, changement literie',
      assignedTo: 'Marie Kouassi',
      hotel: 'Villa Prestige Cocody',
      room: '205',
      priority: 'high',
      status: 'in-progress',
      dueTime: '14:00',
      estimatedDuration: 45
    },
    {
      id: '2',
      title: 'Vérification équipements',
      description: 'Vérifier climatisation et WiFi',
      assignedTo: 'Jean Koffi',
      hotel: 'Villa Prestige Cocody',
      room: '203',
      priority: 'medium',
      status: 'pending',
      dueTime: '15:30',
      estimatedDuration: 20
    },
    {
      id: '3',
      title: 'Préparation arrivée VIP',
      description: 'Décoration spéciale, champagne, fleurs',
      assignedTo: 'Fatou Traoré',
      hotel: 'Villa Prestige Cocody',
      room: '301',
      priority: 'high',
      status: 'pending',
      dueTime: '16:00',
      estimatedDuration: 30
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'busy': return 'bg-orange-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'busy': return 'Occupé';
      case 'offline': return 'Hors ligne';
      default: return 'Inconnu';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-500/10';
      case 'medium': return 'border-l-orange-500 bg-orange-500/10';
      case 'low': return 'border-l-green-500 bg-green-500/10';
      default: return 'border-l-gray-500 bg-gray-500/10';
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-orange-400';
      case 'in-progress': return 'text-blue-400';
      case 'completed': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const assignTask = (taskId: string, staffId: string) => {
    const staffMember = staff.find(s => s.id === staffId);
    if (staffMember) {
      setTasks(prev => 
        prev.map(task => 
          task.id === taskId 
            ? { ...task, assignedTo: staffMember.name, status: 'pending' as const }
            : task
        )
      );
    }
  };

  const completeTask = (taskId: string) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId 
          ? { ...task, status: 'completed' as const }
          : task
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#F6B800]">Gestion du Personnel</h2>
        <Button className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
          <Users className="w-4 h-4 mr-2" />
          Ajouter un employé
        </Button>
      </div>

      <Tabs defaultValue="staff" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800">
          <TabsTrigger value="staff" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Users className="w-4 h-4 mr-2" />
            Équipe
          </TabsTrigger>
          <TabsTrigger value="tasks" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <CheckSquare className="w-4 h-4 mr-2" />
            Tâches
          </TabsTrigger>
          <TabsTrigger value="schedule" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Calendar className="w-4 h-4 mr-2" />
            Planning
          </TabsTrigger>
        </TabsList>

        <TabsContent value="staff" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {staff.map((member) => (
              <Card key={member.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#FFF8F0]">{member.name}</h3>
                      <p className="text-sm text-gray-400">{member.role}</p>
                    </div>
                    <Badge className={`${getStatusColor(member.status)} text-white`}>
                      {getStatusText(member.status)}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Note</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-[#F6B800] font-semibold">{member.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Tâches terminées</span>
                      <span className="text-[#F6B800] font-semibold">{member.tasksCompleted}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Horaire</span>
                      <span className="text-gray-300">{member.shift}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Téléphone</span>
                      <span className="text-gray-300">{member.phone}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1 border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black">
                      <Phone className="w-4 h-4 mr-1" />
                      Appeler
                    </Button>
                    <Button size="sm" className="flex-1 bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                      Assigner
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Tâches en cours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks.filter(t => t.status !== 'completed').map((task) => (
                    <div
                      key={task.id}
                      className={`p-4 rounded-lg border-l-4 ${getPriorityColor(task.priority)}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-[#FFF8F0]">{task.title}</h4>
                        <Badge className={getTaskStatusColor(task.status)}>
                          {task.status === 'pending' ? 'En attente' : 'En cours'}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-gray-400 mb-3">{task.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">Assigné à:</span>
                          <p className="text-[#F6B800]">{task.assignedTo}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Heure limite:</span>
                          <p className="text-gray-300">{task.dueTime}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Chambre:</span>
                          <p className="text-gray-300">{task.room}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Durée est.:</span>
                          <p className="text-gray-300">{task.estimatedDuration} min</p>
                        </div>
                      </div>

                      <div className="flex space-x-2 mt-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
                        >
                          Réassigner
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => completeTask(task.id)}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          Marquer terminé
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Tâches terminées aujourd'hui</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tasks.filter(t => t.status === 'completed').map((task) => (
                    <div key={task.id} className="p-3 bg-green-500/10 border-l-4 border-l-green-500 rounded-lg">
                      <div className="flex items-center justify-between">
                        <h5 className="font-medium text-[#FFF8F0]">{task.title}</h5>
                        <CheckSquare className="w-5 h-5 text-green-400" />
                      </div>
                      <p className="text-sm text-gray-400 mt-1">
                        Terminé par {task.assignedTo} - Chambre {task.room}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Tâches en cours</p>
                    <p className="text-2xl font-bold text-[#F6B800]">
                      {tasks.filter(t => t.status === 'in-progress').length}
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">En attente</p>
                    <p className="text-2xl font-bold text-[#F6B800]">
                      {tasks.filter(t => t.status === 'pending').length}
                    </p>
                  </div>
                  <AlertCircle className="w-8 h-8 text-orange-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Terminées</p>
                    <p className="text-2xl font-bold text-[#F6B800]">
                      {tasks.filter(t => t.status === 'completed').length}
                    </p>
                  </div>
                  <CheckSquare className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Équipe active</p>
                    <p className="text-2xl font-bold text-[#F6B800]">
                      {staff.filter(s => s.status !== 'offline').length}
                    </p>
                  </div>
                  <Users className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Planning de la semaine</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-8 gap-2 text-sm font-semibold text-gray-300">
                  <div></div>
                  <div>Lun</div>
                  <div>Mar</div>
                  <div>Mer</div>
                  <div>Jeu</div>
                  <div>Ven</div>
                  <div>Sam</div>
                  <div>Dim</div>
                </div>
                
                {staff.map((member) => (
                  <div key={member.id} className="grid grid-cols-8 gap-2 items-center">
                    <div className="font-medium text-[#FFF8F0]">{member.name}</div>
                    {Array(7).fill(0).map((_, index) => (
                      <div key={index} className="p-2 bg-gray-700 rounded text-center text-sm">
                        <div className="text-[#F6B800]">{member.shift}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StaffManagement;
