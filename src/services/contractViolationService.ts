
import { supabase } from '@/integrations/supabase/client';
import { ContractViolation, CreateViolationData } from '@/types/subscription';

export class ContractViolationService {
  static async getContractViolations(): Promise<ContractViolation[]> {
    const { data, error } = await supabase
      .from('contract_violations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []) as ContractViolation[];
  }

  static async createViolation(violation: CreateViolationData): Promise<ContractViolation> {
    const { data, error } = await supabase
      .from('contract_violations')
      .insert(violation)
      .select()
      .single();

    if (error) throw error;
    return data as ContractViolation;
  }

  static async updateViolationStatus(id: string, status: ContractViolation['status'], actionTaken?: string): Promise<void> {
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

    if (error) throw error;
  }
}
