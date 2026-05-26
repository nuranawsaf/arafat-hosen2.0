import { useEffect, useState } from 'react';

import { IOffice, IOfficeEntry } from '@/types';

export const useGetOffice = () => {
  const [data] = useState<IOffice[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
      } catch (error) {
        console.error('Error fetching office :', error);
      }
    };

    fetchData();
  }, []);
  return { data };
};

export const useGetOfficeEntry = (category: string) => {
  const [data] = useState<IOfficeEntry[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
      } catch (error) {
        console.error('Error fetching office entry:', error);
      }
    };

    fetchData();
  }, [category]);

  return { data };
};
