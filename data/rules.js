// src/data/rules.js
let rules = [];

export const addRule = (rule) => {
  rules.push(rule);
};

export const getRules = () => rules;

export const clearRules = () => {
  rules = [];
};

// NEW: deleteRule
export const deleteRule = (id) => {
  rules = rules.filter((r) => r.id !== id);
};
