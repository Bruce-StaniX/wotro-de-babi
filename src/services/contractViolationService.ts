
import { supabase } from '@/integrations/supabase/client';
import { ContractViolation, CreateViolationData } from '@/types/subscription';

export class ContractViolationService {
  static async getContractViolations(): Promise<ContractViolation[]> {
    console.log('ContractViolationService: Starting getContractViolations');
    try {
      const { data, error } = await supabase
        .from('contract_violations')
        .select('*')
        .order('created_at', { ascending: false });

      console.log('ContractViolationService: Supabase response', { data, error });

      if (error) {
        console.error('ContractViolationService: Error from Supabase:', error);
        throw error;
      }
      
      const result = (data || []) as ContractViolation[];
      console.log('ContractViolationService: Returning violations:', result.length);
      return result;
    } catch (error) {
      console.error('ContractViolationService: Exception caught:', error);
      throw error;
    }
  }

  static async createViolation(violation: CreateViolationData): Promise<ContractViolation> {
    console.log('ContractViolationService: Creating violation', violation);
    try {
      const { data, error } = await supabase
        .from('contract_violations')
        .insert(violation)
        .select()
        .single();

      if (error) {
        console.error('ContractViolationService: Create error:', error);
        throw error;
      }

      console.log('ContractViolationService: Created violation:', data);
      return data as ContractViolation;
    } catch (error) {
      console.error('ContractViolationService: Create exception:', error);
      throw error;
    }
  }

  static async updateViolationStatus(id: string, status: ContractViolation['status'], actionTaken?: string): Promise<void> {
    console.log('ContractViolationService: Updating violation status', { id, status, actionTaken });
    try {
      const updateData: any = { 
        status, 
        updated_at: new Date().toISOString() 
      };

      if (actionTaken) {
        updateData.action_taken = actionTaken;
      }

      if (status === 'resolved') {
        updateData.resolution_date = new Date().toISOString();
      }

      const { error } = await supabase
        .from('contract_violations')
        .update(updateData)
        .eq('id', id);

      if (error) {
        console.error('ContractViolationService: Update error:', error);
        throw error;
      }

      console.log('ContractViolationService: Violation status updated successfully');
    } catch (error) {
      console.error('ContractViolationService: Update exception:', error);
      throw error;
    }
  }
}
