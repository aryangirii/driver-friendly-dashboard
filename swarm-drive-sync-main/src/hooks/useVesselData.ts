import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Vessel } from '@/types/vessel';

export const useVesselData = () => {
  const [vessels, setVessels] = useState<Vessel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const fetchVessels = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('vessel')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setVessels(data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching vessels:', err);
      setError('Failed to fetch vessel data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVessels();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('vessel-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'vessel'
        },
        (payload) => {
          console.log('Real-time update:', payload);
          
          if (payload.eventType === 'INSERT') {
            setVessels(prev => [payload.new as Vessel, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setVessels(prev => 
              prev.map(v => v.id === (payload.new as Vessel).id ? payload.new as Vessel : v)
            );
          } else if (payload.eventType === 'DELETE') {
            setVessels(prev => prev.filter(v => v.id !== (payload.old as Vessel).id));
          }
        }
      )
      .subscribe((status) => {
        console.log('Subscription status:', status);
        setIsConnected(status === 'SUBSCRIBED');
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchVessels]);

  // Get the latest vessel data (most recent entry)
  const latestVessel = vessels.length > 0 ? vessels[0] : null;

  // Get active vessels count
  const activeCount = vessels.filter(v => v.active).length;

  // Get SOS alerts
  const sosAlerts = vessels.filter(v => v.sos);

  // Get flame/gas alerts
  const dangerAlerts = vessels.filter(v => v.flame || v.mq5_raw > 500);

  return {
    vessels,
    latestVessel,
    activeCount,
    sosAlerts,
    dangerAlerts,
    loading,
    error,
    isConnected,
    refetch: fetchVessels
  };
};
