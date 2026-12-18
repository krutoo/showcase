import type { FC, InputHTMLAttributes } from 'react';
import classNames from 'classnames';
import styles from './input.m.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input: FC<InputProps> = ({ className, ...restProps }: InputProps) => {
  return <input className={classNames(styles.input, className)} {...restProps} />;
};
