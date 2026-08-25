1. Create a Cloudinary upload preset
In Cloudinary:

Settings → Upload → Upload presets → Add upload preset

Set the preset's Signing Mode to Unsigned. 
C
Cloudinary
+1

You'll need:

Cloud name:     your_cloud_name
Upload preset:  your_unsigned_preset

For example:

Cloud name:     myapp123
Upload preset:  mobile_uploads

Don't put your API Secret in your Expo app.

For an unsigned preset, I'd also recommend restricting things like allowed formats and maximum file size in the Cloudinary preset.