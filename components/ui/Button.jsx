export default function Button({ children, href, variant = 'primary', size = 'md', className = '', ...props }) {
  const classes = `button button-${variant} button-${size} ${className}`;
  return href ? <a href={href} className={classes} {...props}>{children}</a> : <button className={classes} {...props}>{children}</button>;
}
