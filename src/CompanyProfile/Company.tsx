import { Avatar, Button, Divider } from "@mantine/core";
import { IconBriefcase, IconMapPin } from "@tabler/icons-react";

const Company = () => {
    return <div className="w-3/4">
        <div className="relative">
            <img className="rounded-t-2xl" src="/Profile/banner.jpg" alt="" />
            <img className="w-36 h-36 rounded-3xl -bottom-1/4 absolute left-5 p-2 border-mine-shaft-950 bg-mine-shaft-950 border-8" src="/Icons/Google.png" alt="" />
        </div>
        <div className="px-3 mt-16">
            <div className="text-3xl font-semibold flex justify-between">Google
                <Avatar.Group>
                    <Avatar src="avatar2.png" />
                    <Avatar src="avatar1.png" />
                    <Avatar src="avatar.png" />
                    <Avatar>+10k</Avatar>
                </Avatar.Group>
            </div>
            <div className="flex gap-1 text-lg text-mine-shaft-300 items-center">
                <IconMapPin className="h-5 w-5 stroke={1.5}" /> New York, United States
            </div>
            <Divider size="xs" my="xl" />
        </div>
    </div>
}
export default Company;