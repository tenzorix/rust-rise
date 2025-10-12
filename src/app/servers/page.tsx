import Servers from "@/components/app/servers/servers";

import styles from "../../../public/shared/styles/servers.module.scss";

export default function ServersPage() {
    return (
        <div className={styles.serversPage}>
            <Servers />
        </div>
    );
}
