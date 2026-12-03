import logoN from '~/assets/logo-n.png';
import { forwardRef } from 'react';
import { classes } from '~/utils/style';
import styles from './monogram.module.css';

export const Monogram = forwardRef(({ highlight, className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      aria-hidden
      className={classes(styles.monogram, highlight && styles.interactive, className)}
      {...props}
    >
      <img className={styles.logo} src={logoN} alt="" width={40} height={40} />
      {highlight && <span className={styles.highlight} />}
    </span>
  );
});
