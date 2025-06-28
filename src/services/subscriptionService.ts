
import { SubscriptionPlanService } from './subscriptionPlanService';
import { EstablishmentSubscriptionService } from './establishmentSubscriptionService';
import { SubscriptionPaymentService } from './subscriptionPaymentService';
import { ContractViolationService } from './contractViolationService';
import { SubscriptionNotificationService } from './subscriptionNotificationService';

// Re-export types for backward compatibility
export * from '@/types/subscription';

// Re-export all services as a unified SubscriptionService
export class SubscriptionService {
  // Plans d'abonnement
  static getSubscriptionPlans = SubscriptionPlanService.getSubscriptionPlans;

  // Abonnements des établissements
  static getEstablishmentSubscriptions = EstablishmentSubscriptionService.getEstablishmentSubscriptions;
  static createSubscription = EstablishmentSubscriptionService.createSubscription;
  static updateSubscriptionStatus = EstablishmentSubscriptionService.updateSubscriptionStatus;

  // Paiements
  static getSubscriptionPayments = SubscriptionPaymentService.getSubscriptionPayments;
  static createPayment = SubscriptionPaymentService.createPayment;
  static updatePaymentStatus = SubscriptionPaymentService.updatePaymentStatus;

  // Violations de contrat
  static getContractViolations = ContractViolationService.getContractViolations;
  static createViolation = ContractViolationService.createViolation;
  static updateViolationStatus = ContractViolationService.updateViolationStatus;

  // Notifications
  static sendNotification = SubscriptionNotificationService.sendNotification;
}
