'use client'
import { useState } from 'react'
import { Pencil, PlusCircle, ImageIcon, X, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import { updateLesson } from '@/actions/teacher/lesson/edit-lesson';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface EditChapterSecLeftImgProps {
    initialData: string;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const EditChapterSecLeftImg = ({ initialData }: EditChapterSecLeftImgProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [imageUrl, setImageUrl] = useState(initialData);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { idLesson } = useParams<{idLesson:string}>()
const router=useRouter()
    
    const toggleEdit = () => {
        setIsEditing((prev) => !prev);
        setError(null);
    };

    

    // Validation function
    const validateFile = (file: File): { valid: boolean; error?: string } => {
        // Check file type
        if (!ALLOWED_FORMATS.includes(file.type)) {
            return {
                valid: false,
                error: `Invalid file format. Allowed formats: JPEG, PNG, WebP, GIF`
            };
        }

        // Check file size
        if (file.size > MAX_FILE_SIZE) {
            return {
                valid: false,
                error: `File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit. Current size: ${(file.size / (1024 * 1024)).toFixed(2)}MB`
            };
        }

        return { valid: true };
    };

    const handleImageUpload = async (file: File | undefined) => {
        if (!file) {
            setError('No file selected');
            return;
        }

        // Validate the file
        const validation = validateFile(file);
        if (!validation.valid) {
            setError(validation.error || 'File validation failed');
            return;
        }

        try {
            setIsLoading(true);
            setError(null);
            
            // Create preview URL
            const previewUrl = URL.createObjectURL(file);
            setImageUrl(previewUrl);

            // Upload to server
            const formData = new FormData();
            formData.append('file', file);
            
                await updateLesson({ id: idLesson, image: file });
            router.refresh()
            setIsEditing(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to upload image');
            setImageUrl(initialData); // Revert to original on error
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card >
            <CardHeader className=" flex items-center justify-between">
                <CardTitle>Lesson Image</CardTitle>
                <CardAction>
                     <Button 
                        onClick={toggleEdit} 
                        variant="ghost" 
                        className="flex items-center gap-1"
                        disabled={isLoading}
                    >
                    {isEditing && (
                        <> <X className="h-4 w-4" /> Cancel </>
                    )}
                    {!isEditing && !imageUrl && (
                        <> <PlusCircle className="h-4 w-4" /> Add image </>
                    )}
                    {!isEditing && imageUrl && (
                        <> <Pencil className="h-4 w-4" /> Edit image </>
                    )}
                </Button>
                </CardAction>
            </CardHeader>

            <CardContent className="mt-2">
                {!isEditing && (
                    !imageUrl ? (
                        <div className="flex items-center justify-center h-60 bg-slate-200 rounded-md">
                            <ImageIcon className="h-10 w-10 text-slate-500" />
                        </div>
                    ) : (
                        <div className="relative aspect-video mt-2">
                            <Image
                                alt="Course image"
                                fill
                                className="object-cover rounded-md"
                                src={`${imageUrl}`}
                            />
                        </div>
                    )
                )}

                {isEditing && (
                    <div className="flex flex-col items-center justify-center h-60 bg-slate-200 rounded-md border-2 border-dashed border-slate-300">
                        <div className="text-center p-6">
                            <ImageIcon className="h-10 w-10 text-slate-500 mx-auto mb-2" />
                            <p className="text-xs text-muted-foreground mb-2">
                                16:9 aspect ratio recommended
                            </p>
                            <p className="text-xs text-muted-foreground mb-4">
                                Max size: {MAX_FILE_SIZE / (1024 * 1024)}MB
                            </p>
                         <div className="mt-4">
                            <Input 
                                type="file" 
                                id="picture" 
                                className="hidden" 
                                onChange={(e) => handleImageUpload(e.target.files?.[0])}
                                accept={ALLOWED_FORMATS.join(',')}
                                disabled={isLoading}
                            />
                            
                            <Button 
                                variant="outline" 
                                className="flex items-center gap-x-2 border-dashed border-2 px-6 py-4 h-auto cursor-pointer" 
                                asChild
                                disabled={isLoading}
                            >
                                <Label htmlFor="picture">
                                    <Upload className="h-4 w-4" />
                                    {isLoading ? 'Uploading...' : 'Choose File'}
                                </Label>
                            </Button>
                        </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export default EditChapterSecLeftImg