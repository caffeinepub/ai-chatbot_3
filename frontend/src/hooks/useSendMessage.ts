import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { sendMessageToOpenAI } from '../services/openai';

export function useSendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userMessage: string): Promise<string> => {
      if (!actor) throw new Error('Actor not available');

      // Send message to OpenAI and get response
      const botResponse = await sendMessageToOpenAI(userMessage);

      // Save user message to backend
      await actor.sendMessage(userMessage);

      return botResponse;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });
}
