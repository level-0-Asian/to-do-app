import * as React from "react";
import styles from "./header.module.css";

const Header: React.FC<HTMLHeadElement> = () => {
    return (
        <header>
            <h1><p>To</p>-Do</h1>
            <div className={styles.Search}></div>
            <div className={styles.HeaderRight}>
                <div className={styles.Btn}></div>
                <div className={styles.Date}></div>
            </div>
        </header>
    )
}

export default Header;