import React from "react";
import { LayoutDashboard } from 'lucide-react';
import { Inbox } from 'lucide-react';
import { CalendarDays } from 'lucide-react';
import { BriefcaseBusiness } from 'lucide-react';
import { Users } from 'lucide-react';
import { Send } from 'lucide-react';
import { Layers } from 'lucide-react';
import { CirclePile } from 'lucide-react';
import { MessageSquareWarning } from 'lucide-react';
import { Cog } from 'lucide-react';


function Sidebar() {
  return (
    <div className="w-64 bg-peach-100 p-6 shadow">

      <h1 className="text-3xl font-bold text-orange-500 mb-10">
        Staffsync
      </h1>

      <ul className="space-y-5">

        <li className="flex gap-2"><LayoutDashboard />Dashboard</li>

        <li className="flex gap-2"><Inbox />Inbox</li>

        <li className="flex gap-2"><CalendarDays />Calendar</li>

        <li className="text-gray-400 uppercase text-sm">
          Recruitment
        </li>

        <li className="flex gap-2"><BriefcaseBusiness />Jobs</li>

        <li className="flex gap-2"><Users />Candidates</li>

        <li className="flex gap-2"><Send />Referrals</li>

        <li className="flex gap-2"><Layers />Career Site</li>

        <li className="text-gray-400 uppercase text-sm">
          Organization
        </li>

        <li className="flex gap-2"><CirclePile />Structure</li>

        <li className="flex gap-2"><MessageSquareWarning />Reports</li>

        <li className="flex gap-2"><Cog />Settings</li>

      </ul>

    </div>
  );
}

export default Sidebar;