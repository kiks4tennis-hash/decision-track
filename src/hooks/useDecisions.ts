import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchDecisions,
  createDecision,
  updateDecisionResult,
  deleteDecision,
} from "../services/decisionService";
import { supabase } from "../lib/supabase";
import { Decision } from "../types/decision";


export const useDecisions = () => {
  const queryClient = useQueryClient();

  const decisionsQuery = useQuery({
    queryKey: ["decisions"],
    queryFn: fetchDecisions,
  });

  const createMutation = useMutation({
    mutationFn: createDecision,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["decisions"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteDecision,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["decisions"] });
    },
  });
  
  const updateMutation = useMutation({
    mutationFn: (
      {
      id,
      title,
      result,
      confidence,
    }: {
      id: string;
      title: string;
      result?: string;
      confidence: number;
    }) => updateDecisionResult(id, { title, result, confidence }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["decisions"] }),
  });

  return {
    ...decisionsQuery,
    createDecision: createMutation.mutate,
    deleteDecision: deleteMutation.mutate,
    updateDecision: updateMutation.mutate,
  };
};

