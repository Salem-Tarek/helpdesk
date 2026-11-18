import { Button } from '@/components/ui/button'
export default function Login() {
    return (
        <div className='mx-4'>
            <h1>
                Hello Login Page
            </h1>

            <div className="bg-brand text-brand-foreground">
                HelpDesk
            </div>
            <div className="flex gap-2 my-4">
                <Button size="lg">Default Btn Lg</Button>
                <Button variant="outline" size="lg">Outline Btn Lg</Button>
                <Button variant="ghost" size="lg">Ghost Btn Lg</Button>
                <Button variant="destructive" size="lg">Destructive Btn Lg</Button>
                <Button variant="secondary" size="lg">Secondary Btn Lg</Button>
            </div>
            <div className='flex gap-2'>
                <span className="text-success">Completed</span>
                <span className="text-warning">Pending</span>
                <span className="text-destructive">Failed</span>
                <span className="text-info">Information</span>
            </div>
        </div>
    )
}