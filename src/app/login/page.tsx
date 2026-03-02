import { login, signup } from './actions'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default async function LoginPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const searchParams = await props.searchParams;
    const message = typeof searchParams.message === 'string' ? searchParams.message : null;

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-gray-50 dark:bg-zinc-950">
            <div className="w-full max-w-sm flex flex-col gap-4">
                {message && (
                    <div className="bg-primary/10 text-primary text-sm p-3 rounded-md border border-primary/20 text-center">
                        {message}
                    </div>
                )}
                <Tabs defaultValue="login" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="login">Connexion</TabsTrigger>
                        <TabsTrigger value="register">Inscription</TabsTrigger>
                    </TabsList>

                    <TabsContent value="login">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-2xl">KakeTier</CardTitle>
                                <CardDescription>
                                    Connectez-vous à votre espace personnel.
                                </CardDescription>
                            </CardHeader>
                            <form>
                                <CardContent className="space-y-4 pb-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email-login">Email</Label>
                                        <Input
                                            id="email-login"
                                            name="email"
                                            type="email"
                                            placeholder="m@example.com"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password-login">Mot de passe</Label>
                                        <Input id="password-login" name="password" type="password" required />
                                    </div>
                                </CardContent>
                                <CardFooter className="flex flex-col space-y-2">
                                    <Button className="w-full" formAction={login}>
                                        Se connecter
                                    </Button>
                                </CardFooter>
                            </form>
                        </Card>
                    </TabsContent>

                    <TabsContent value="register">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-2xl">Inscription</CardTitle>
                                <CardDescription>
                                    Créez un compte pour commencer.
                                </CardDescription>
                            </CardHeader>
                            <form>
                                <CardContent className="space-y-4 pb-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email-register">Email</Label>
                                        <Input
                                            id="email-register"
                                            name="email"
                                            type="email"
                                            placeholder="m@example.com"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password-register">Mot de passe</Label>
                                        <Input id="password-register" name="password" type="password" required />
                                    </div>
                                </CardContent>
                                <CardFooter className="flex flex-col space-y-2">
                                    <Button className="w-full" formAction={signup}>
                                        Créer un compte
                                    </Button>
                                </CardFooter>
                            </form>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
