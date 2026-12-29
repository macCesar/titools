import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const script = fileURLToPath(new URL('../skills/ti-module-release/scripts/verify_zip.py', import.meta.url));

test('native ZIP verifier documents inputs and requires expected source values', async () => {
  assert.match((await run('python3', [script, '--help'])).stdout, /--payload/);
  await assert.rejects(run('python3', [script]), { code: 2 });
});

for (const [platform, version, file] of [['iphone', '1.8.0', 'libti.demo.a'], ['android', '2.1.1', 'ti.demo.jar']]) {
  test(`${platform} verifies independent versions, required payload and downloaded ZIP integrity`, async t => {
    const dir = await mkdtemp(join(tmpdir(), 'module-zip-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const path = join(dir, 'demo.zip');
    const args = [script, path, '--platform', platform, '--version', version, '--module-id', 'ti.demo',
      '--min-sdk', '13.0.0', '--payload', file];
    const build = async (id, data) => run('python3', ['-c', `
import sys,zipfile
path, platform, version, filename, module, payload = sys.argv[1:]
base = f"modules/{platform}/ti.demo/{version}/"
with zipfile.ZipFile(path, "w") as z:
    z.writestr(base+"manifest", f"moduleid: {module}\\nplatform: {platform}\\nversion: {version}\\nminsdk: 13.0.0")
    z.writestr(base+filename, payload)
`, path, platform, version, file, id, data]);
    await build('ti.demo', 'binary fixture');
    const result = JSON.parse((await run('python3', args)).stdout);
    assert.equal(result.version, version);
    await run('python3', [...args, '--sha256', result.sha256]);
    await assert.rejects(run('python3', [...args, '--payload', 'missing']), /missing/);
    await assert.rejects(run('python3', [...args, '--sha256', '0'.repeat(64)]), /SHA-256 mismatch/);
    await assert.rejects(run('python3', [...args, '--version', '3.0.0']), /missing/);
    await build('ti.other', 'binary fixture');
    await assert.rejects(run('python3', args), /moduleid/);
    await build('ti.demo', '');
    await assert.rejects(run('python3', args), /empty payload/);
    await writeFile(path, 'broken');
    await assert.rejects(run('python3', args), /zip file/i);
  });
}
