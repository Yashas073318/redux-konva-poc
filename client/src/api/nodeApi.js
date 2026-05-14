import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const useNodesQuery = () => {
    return useQuery({
        queryKey: ['nodes'],
        queryFn: async () => {
            const { data } = await axios.get(`${API_BASE_URL}/nodes`);
            return data;
        },
        refetchInterval: 5000, // Poll every 5 seconds
    });
};

export const useUpdateNodeCoordinates = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ id, x, y }) => {
            const { data } = await axios.post(`${API_BASE_URL}/nodes/update-coordinates`, { id, x, y });
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['nodes'] });
        },
    });
};

export const useAddNode = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (nodeData) => {
            const { data } = await axios.post(`${API_BASE_URL}/nodes`, nodeData);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['nodes'] });
        },
    });
};
