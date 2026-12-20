import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiErrorMessage } from '@/api/client';
import { gmailApi } from '@/api/gmail';
import { queryKeys } from '@/lib/constants';
import { useToast } from '@/components/ui/ToastProvider';

export function useGmailSync() {
  const { addToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: gmailApi.sync,
    onSuccess: (data) => {
      const itemsMsg = `${data.created} new items, ${data.updated} updated`;
      const commitmentsMsg = data.commitmentsGenerated > 0
        ? `, ${data.commitmentsGenerated} commitments generated`
        : '';
      addToast(`Gmail synced. ${itemsMsg}${commitmentsMsg}`, 'success');
      // Refresh every list the sync can touch
      queryClient.invalidateQueries({ queryKey: queryKeys.workspaceItems.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.commitments.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.timeline.all });
    },
    onError: (error) => {
      addToast(apiErrorMessage(error, 'Failed to sync Gmail'), 'error');
    },
  });
}

export function useGmailStatus() {
  return useQuery({
    queryKey: ['gmail', 'status'],
    queryFn: gmailApi.getStatus,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
