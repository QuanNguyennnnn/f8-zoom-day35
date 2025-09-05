import PropTypes from "prop-types";
import styles from "./Button.module.scss";

// Helper nối className gọn gàng
function cx(...args) {
  return args.flat().filter(Boolean).join(" ");
}

export default function Button({
  children,
  primary,
  bordered,
  rounded,
  size = "medium",
  href,
  loading,
  disabled,
  className,
  ...props
}) {
  const classes = cx(
    styles.button,
    styles[size],
    primary && styles.primary,
    bordered && styles.bordered,
    rounded && styles.rounded,
    loading && styles.loading,
    disabled && styles.disabled,
    className
  );

  const Element = href ? "a" : "button";

  return (
    <Element
      href={href}
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className={styles.spinner}></span>}
      {children}
    </Element>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  primary: PropTypes.bool,
  bordered: PropTypes.bool,
  rounded: PropTypes.bool,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  href: PropTypes.string,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
};
