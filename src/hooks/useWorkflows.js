// File: src/hooks/useWorkflows.js

import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/api/apiClient';

const saveWorkflowApi = async (workflowData) => {
  const { data } = await apiClient.post('/workflows/', workflowData);
  return data;
};

export const useSaveWorkflow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveWorkflowApi,
    onSuccess: (savedWorkflow) => {
      console.log('Workflow saved successfully via React Query:', savedWorkflow);
      alert(`Workflow "${savedWorkflow.name}" saved!`);
      
    },
    onError: (error) => {
      console.error('Failed to save workflow:', error);
      alert('Error: Failed to save workflow.');
    },
  });
};