import Card from "@/app/components/card";
import Link from "next/link";


export default function ArchivedNotifications() {
    return (
        <Card>
            <div>Archived notifications</div>
            <div>
                <Link href="/dashboard" className="underline">Default</Link>
            </div>
        </Card>
    );

}