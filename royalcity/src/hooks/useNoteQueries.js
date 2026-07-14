import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from '../api/notes/Note';

export const NOTE_QUERY_KEY = ['notes'];

export function useNotesQuery() {
  return useQuery({
    queryKey: NOTE_QUERY_KEY,
    queryFn: getNotes,
  });
}

export function useCreateNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: NOTE_QUERY_KEY,
      });
    },
  });
}

export function useUpdateNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateNote(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: NOTE_QUERY_KEY,
      });
    },
  });
}

export function useDeleteNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: NOTE_QUERY_KEY,
      });
    },
  });
}
