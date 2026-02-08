import { ElementProps } from './types';

export function createElement({ tag, props, parent }: ElementProps) {
  const element = document.createElement(tag);
  Object.assign(element, props);
  if (parent) {
    parent.appendChild(element);
  }
  return element;
}