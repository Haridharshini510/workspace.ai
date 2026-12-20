import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiErrorMessage } from '@/api/client';
import { calendarApi } from '@/api/calendar';
import { queryKeys } from '@/lib/constants';
import { useToast } from '@/components/ui/ToastProvider';

export function useCalendarSync() {
  const { addToast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (daysAhead?: number) => calendarApi.sync(daysAhead),
    onSuccess: (data) => {
      const itemsMsg = `${data.created} new events, ${data.updated} updated`;
      const commitmentsMsg = data.commitmentsGenerated > 0
        ? `, ${data.commitmentsGenerated} commitments generated`
        : '';
      addToast(`Calendar synced. ${itemsMsg}${commitmentsMsg}`, 'success');
      // Refresh every list the sync can touch
      queryClient.invalidateQueries({ queryKey: queryKeys.workspaceItems.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.commitments.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.timeline.all });
    },
    onError: (error) => {
      addToast(apiErrorMessage(error, 'Failed to sync Calendar'), 'error');
    },
  });
}
