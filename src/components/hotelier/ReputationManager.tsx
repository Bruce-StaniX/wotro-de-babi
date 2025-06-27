
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, MessageSquare, TrendingUp, TrendingDown, Eye, ThumbsUp, ThumbsDown, Reply, Flag } from 'lucide-react';

interface Review {
  id: string;
  platform: string;
  clientName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  responded: boolean;
  response?: string;
  helpful: number;
  verified: boolean;
  hotel: string;
}

interface ReputationMetric {
  platform: string;
  rating: number;
  totalReviews: number;
  trend: 'up' | 'down' | 'stable';
  icon: string;
}

const ReputationManager = () => {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: '1',
      platform: 'Google Reviews',
      clientName: 'Client satisfait',
      rating: 5,
      title: 'Excellent service !',
      comment: 'Établissement très propre, personnel accueillant. Je recommande vivement !',
      date: '2024-01-12',
      responded: true,
      response: 'Merci beaucoup pour votre avis positif ! Nous sommes ravis que votre séjour se soit bien passé.',
      helpful: 8,
      verified: true,
      hotel: 'Villa Prestige Cocody'
    },
    {
      id: '2',
      platform: 'Wotro de Babi',
      clientName: 'Client anonyme #4531',
      rating: 4,
      title: 'Bonne expérience',
      comment: 'Très bien dans l\'ensemble, juste la climatisation qui pourrait être plus performante.',
      date: '2024-01-10',
      responded: false,
      helpful: 3,
      verified: true,
      hotel: 'Villa Prestige Cocody'
    },
    {
      id: '3',
      platform: 'Facebook',
      clientName: 'Client mécontent',
      rating: 2,
      title: 'Déçu par le service',
      comment: 'Attente trop longue, chambre pas prête à l\'heure prévue. Service client à améliorer.',
      date: '2024-01-08',
      responded: false,
      helpful: 1,
      verified: false,
      hotel: 'Villa Prestige Cocody'
    }
  ]);

  const [metrics, setMetrics] = useState<ReputationMetric[]>([
    {
      platform: 'Google Reviews',
      rating: 4.6,
      totalReviews: 127,
      trend: 'up',
      icon: '🔍'
    },
    {
      platform: 'Facebook',
      rating: 4.3,
      totalReviews: 89,
      trend: 'stable',
      icon: '📘'
    },
    {
      platform: 'Wotro de Babi',
      rating: 4.7,
      totalReviews: 156,
      trend: 'up',
      icon: '🏨'
    },
    {
      platform: 'TripAdvisor',
      rating: 4.1,
      totalReviews: 73,
      trend: 'down',
      icon: '✈️'
    }
  ]);

  const [responseText, setResponseText] = useState<Record<string, string>>({});

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />;
      case 'stable': return <div className="w-4 h-4 bg-gray-400 rounded-full" />;
      default: return null;
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-400';
    if (rating >= 3.5) return 'text-yellow-400';
    if (rating >= 2.5) return 'text-orange-400';
    return 'text-red-400';
  };

  const getStarDisplay = (rating: number) => {
    return Array(5).fill(0).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-400'
        }`}
      />
    ));
  };

  const respondToReview = (reviewId: string) => {
    const response = responseText[reviewId];
    if (response && response.trim()) {
      setReviews(prev => 
        prev.map(review => 
          review.id === reviewId 
            ? { ...review, responded: true, response: response.trim() }
            : review
        )
      );
      setResponseText(prev => ({ ...prev, [reviewId]: '' }));
      alert('Réponse publiée avec succès !');
    }
  };

  const requestReview = () => {
    alert('Demande d\'avis envoyée aux clients récents par email et SMS');
  };

  const generateReportLink = () => {
    const reportData = {
      period: '30 derniers jours',
      totalReviews: reviews.length,
      averageRating: 4.4,
      responseRate: '67%',
      platforms: metrics.map(m => m.platform)
    };
    
    alert(`Rapport de réputation généré:\n${JSON.stringify(reportData, null, 2)}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[#F6B800]">Gestion de la Réputation</h2>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            onClick={requestReview}
            className="border-[#F6B800] text-[#F6B800] hover:bg-[#F6B800] hover:text-black"
          >
            <Star className="w-4 h-4 mr-2" />
            Demander avis
          </Button>
          <Button
            onClick={generateReportLink}
            className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
          >
            <Eye className="w-4 h-4 mr-2" />
            Rapport
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800">
          <TabsTrigger value="overview" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <TrendingUp className="w-4 h-4 mr-2" />
            Vue d'ensemble
          </TabsTrigger>
          <TabsTrigger value="reviews" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <MessageSquare className="w-4 h-4 mr-2" />
            Avis & Réponses
          </TabsTrigger>
          <TabsTrigger value="monitoring" className="data-[state=active]:bg-[#F6B800] data-[state=active]:text-black">
            <Eye className="w-4 h-4 mr-2" />
            Surveillance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric) => (
              <Card key={metric.platform} className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl">{metric.icon}</span>
                    {getTrendIcon(metric.trend)}
                  </div>
                  <h3 className="font-semibold text-[#FFF8F0] mb-2">{metric.platform}</h3>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`text-2xl font-bold ${getRatingColor(metric.rating)}`}>
                      {metric.rating}
                    </span>
                    <div className="flex">
                      {getStarDisplay(Math.round(metric.rating))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400">{metric.totalReviews} avis</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Note moyenne générale</p>
                    <p className="text-3xl font-bold text-[#F6B800]">4.4</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                      <span className="text-sm text-green-400">+0.2 ce mois</span>
                    </div>
                  </div>
                  <div className="flex">
                    {getStarDisplay(4)}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Taux de réponse</p>
                    <p className="text-3xl font-bold text-[#F6B800]">67%</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                      <span className="text-sm text-green-400">+12% ce mois</span>
                    </div>
                  </div>
                  <Reply className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Avis positifs</p>
                    <p className="text-3xl font-bold text-[#F6B800]">89%</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                      <span className="text-sm text-green-400">+3% ce mois</span>
                    </div>
                  </div>
                  <ThumbsUp className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4">
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-semibold text-[#FFF8F0]">{review.clientName}</h4>
                          {review.verified && (
                            <Badge className="bg-green-600 text-white text-xs">Vérifié</Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex">
                            {getStarDisplay(review.rating)}
                          </div>
                          <span className="text-sm text-gray-400">• {review.platform}</span>
                          <span className="text-sm text-gray-400">• {new Date(review.date).toLocaleDateString('fr-FR')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1 text-gray-400">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-sm">{review.helpful}</span>
                      </div>
                      {review.responded ? (
                        <Badge className="bg-green-600 text-white">Répondu</Badge>
                      ) : (
                        <Badge className="bg-orange-600 text-white">À répondre</Badge>
                      )}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="font-medium text-[#FFF8F0] mb-2">{review.title}</h5>
                    <p className="text-gray-300">{review.comment}</p>
                  </div>

                  {review.responded && review.response && (
                    <div className="bg-gray-700 p-4 rounded-lg mb-4 border-l-4 border-l-[#F6B800]">
                      <div className="flex items-center space-x-2 mb-2">
                        <Reply className="w-4 h-4 text-[#F6B800]" />
                        <span className="text-sm font-semibold text-[#F6B800]">Votre réponse</span>
                      </div>
                      <p className="text-gray-300">{review.response}</p>
                    </div>
                  )}

                  {!review.responded && (
                    <div className="space-y-3">
                      <textarea
                        value={responseText[review.id] || ''}
                        onChange={(e) => setResponseText(prev => ({ ...prev, [review.id]: e.target.value }))}
                        placeholder="Rédigez votre réponse..."
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-[#FFF8F0] h-24"
                      />
                      <div className="flex space-x-2">
                        <Button
                          onClick={() => respondToReview(review.id)}
                          className="bg-[#F6B800] text-black hover:bg-[#F6B800]/90"
                        >
                          <Reply className="w-4 h-4 mr-2" />
                          Répondre
                        </Button>
                        <Button
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-600"
                        >
                          <Flag className="w-4 h-4 mr-2" />
                          Signaler
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="monitoring" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-[#F6B800]">Surveillance Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-[#FFF8F0]">Nouveaux avis détectés</h4>
                      <p className="text-sm text-gray-400">Surveillance automatique sur toutes les plateformes</p>
                    </div>
                    <Badge className="bg-green-600 text-white">Actif</Badge>
                  </div>
                </div>

                <div className="p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-[#FFF8F0]">Alertes avis négatifs</h4>
                      <p className="text-sm text-gray-400">Notification immédiate pour avis ≤ 3 étoiles</p>
                    </div>
                    <Badge className="bg-green-600 text-white">Actif</Badge>
                  </div>
                </div>

                <div className="p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-[#FFF8F0]">Mentions sur réseaux sociaux</h4>
                      <p className="text-sm text-gray-400">Recherche de mentions de vos établissements</p>
                    </div>
                    <Badge className="bg-orange-600 text-white">En pause</Badge>
                  </div>
                </div>

                <div className="p-4 bg-gray-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-[#FFF8F0]">Analyse de sentiment</h4>
                      <p className="text-sm text-gray-400">IA pour analyser le ton des commentaires</p>
                    </div>
                    <Badge className="bg-blue-600 text-white">Beta</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Mots-clés surveillés</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['Villa Prestige', 'Cocody', 'Wotro de Babi', 'hôtel Abidjan', 'discret'].map((keyword, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-700 rounded">
                      <span className="text-[#FFF8F0]">{keyword}</span>
                      <Badge variant="outline" className="border-[#F6B800] text-[#F6B800]">
                        12 mentions
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                  Ajouter mot-clé
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-[#F6B800]">Concurrents surveillés</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['Concurrent A', 'Concurrent B', 'Concurrent C'].map((competitor, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-700 rounded">
                      <span className="text-[#FFF8F0]">{competitor}</span>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="border-yellow-500 text-yellow-400">
                          4.2★
                        </Badge>
                        <Badge variant="outline" className="border-gray-500 text-gray-400">
                          45 avis
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-[#F6B800] text-black hover:bg-[#F6B800]/90">
                  Ajouter concurrent
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ReputationManager;
