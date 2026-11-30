param([Parameter(Mandatory=$true)][string]$InputFile,[Parameter(Mandatory=$true)][string]$OutputFile)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Speech
$synth = $null
$rendered = $false
try {
    $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
    $voices = @($synth.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -eq 'en-US' })
    if ($voices.Count -eq 0) { throw 'Windows İngilizce (ABD) ses paketi bulunamadı.' }
    $synth.SelectVoice($voices[0].VoiceInfo.Name)
    $synth.Rate = 0
    $synth.SetOutputToWaveFile($OutputFile)
    $synth.Speak([System.IO.File]::ReadAllText($InputFile,[System.Text.Encoding]::UTF8))
    $rendered = $true
} catch {
    # Some Windows hosts cannot enumerate voices through System.Speech.
    # Fall back to the same installed, offline en-US SAPI voice, never a cloud voice.
} finally { if ($null -ne $synth) { $synth.Dispose() } }
if (-not $rendered) {
    $voice = $null
    $stream = $null
    try {
        $voice = New-Object -ComObject SAPI.SpVoice
        $voices = $voice.GetVoices('Language=409')
        if ($voices.Count -eq 0) { throw 'Windows English (US) voice is not installed.' }
        $voice.Voice = $voices.Item(0)
        $voice.Rate = 0
        $stream = New-Object -ComObject SAPI.SpFileStream
        $stream.Open($OutputFile, 3, $false)
        $voice.AudioOutputStream = $stream
        [void]$voice.Speak([System.IO.File]::ReadAllText($InputFile,[System.Text.Encoding]::UTF8))
    } finally {
        if ($null -ne $stream) { $stream.Close(); [void][System.Runtime.InteropServices.Marshal]::FinalReleaseComObject($stream) }
        if ($null -ne $voice) { [void][System.Runtime.InteropServices.Marshal]::FinalReleaseComObject($voice) }
    }
}
