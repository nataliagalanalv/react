import { differenceInDays, parseISO } from 'date-fns';


export const getDaysDifference = (startDate: Date | string, endDate: Date | string): number => {

    const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
    const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;

    return differenceInDays(end, start);
};