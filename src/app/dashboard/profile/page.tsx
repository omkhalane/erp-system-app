"use client";
import { useState, type FormEvent } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ProfilePage() {
  const { profile, saveProfile } = useAuth();
  const { toast } = useToast();
  const [companyName,setName] = useState(profile?.companyName || '');
  const [gstInfo,setGst] = useState(profile?.gstInfo || '');
  const [busy,setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true);
    try { await saveProfile({companyName,gstInfo}); toast({title:'Demo settings saved',description:'Stored in this browser only.'}); }
    catch (error) { toast({variant:'destructive',title:'Could not save settings',description:error instanceof Error ? error.message : 'Browser storage is unavailable.'}); }
    finally {setBusy(false);}
  }
  return <><h1 className="text-2xl font-bold">Workspace settings</h1><Card className="max-w-2xl"><CardHeader><CardTitle>Demo company</CardTitle><CardDescription>Local sample settings only. Do not enter real company or tax information.</CardDescription></CardHeader><CardContent><form onSubmit={submit} className="space-y-5"><div className="space-y-2"><Label htmlFor="company">Sample company name</Label><Input id="company" required maxLength={100} value={companyName} onChange={e=>setName(e.target.value)}/></div><div className="space-y-2"><Label htmlFor="gst">Sample tax reference (optional)</Label><Input id="gst" maxLength={50} value={gstInfo} onChange={e=>setGst(e.target.value)}/></div><Button type="submit" disabled={busy}>{busy?'Saving…':'Save settings'}</Button></form></CardContent></Card></>;
}
