export const normalizePhone = (phone: string) => {
    return phone.replace(/\D/g, '');
};