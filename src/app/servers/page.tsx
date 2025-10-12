import Servers from "@/components/app/servers/servers";
import styles from "@/components/app/servers/servers.module.scss";

export default function ServersPage() {
    return (
        <div className={styles.serversPage}>
            <Servers />
        </div>
    );
}
