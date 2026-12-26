import React from 'react';

export default function DashboardLayout({ children, userAnalitics, revenueMetrics, notifications }:
    { children: React.ReactNode, userAnalitics: React.ReactNode, revenueMetrics: React.ReactNode, notifications: React.ReactNode }) {
    return (

        <div >
            <div>{children}</div>
            <div className='flex'>
                <div className='flex flex-col'>
                    <div>{userAnalitics}</div>
                    <div>{revenueMetrics}</div>
                </div>
                <div className='flex flex-1'>{notifications}</div>
            </div>
        </div>

    )
}
