export const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value.trim());
export const isPhone = (value) => /^\+?\d{10,13}$/.test(value.replace(/[\s-]/g, ''));
