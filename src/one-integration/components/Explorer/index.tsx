import { useState } from 'react';
import { getIcon } from 'one-integration/components/icon';
import { Directory, File } from 'one-integration/utils/file-tree';
import * as ExplorerCSS from './index.module.scss';
import { ActionMenu, MenuItems, contextMenuItemConfig } from './ActionMenu';
import { EditorState } from 'one-integration/pages/code/state/type';
import React from 'react';

const FileIcon = ({ extension, name }: { name?: string; extension?: string }) => {
  const icon = getIcon(extension || '', name || '');
  return <span className='pr-2'>{icon}</span>;
};

// add rename
const FileComponent = ({ file, selectedFile, onSelect }: ExplorerProps & { file: File }) => {
  const [isRenaming, setIsRenaming] = useState(false);
  const [newName, setNewName] = useState(file.name);

  const handleRename = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      file.name = newName;
      setIsRenaming(false);
    }
  };

  return (
    <div
      className={`flex pl-2 ${ExplorerCSS['center']} ${
        selectedFile?.name === file.name ? ExplorerCSS['selected'] : null
      }  ${ExplorerCSS['file']}`}
      onClick={() => onSelect?.(file)}
    >
      <FileIcon extension={file.name.split('.').pop() || ''} />
      {isRenaming ? (
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onBlur={() => {
            file.name = newName;
            setIsRenaming(false);
          }}
          onKeyUp={handleRename}
          autoFocus
        />
      ) : (
        <span onDoubleClick={() => setIsRenaming(true)}>{file.name}</span>
      )}
    </div>
  );
};

const DirectoryComponent = ({ directory, selectedFile, onSelect }: ExplorerProps & { directory: Directory }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);

  return (
    <div className='pl-2'>
      <div className={`flex ${ExplorerCSS['center']} ${ExplorerCSS['row-item']}`} onClick={handleToggle}>
        <FileIcon name={isOpen ? 'openDirectory' : 'closedDirectory'} />
        {directory.name}
      </div>
      {isOpen &&
        Array.from(directory.directories.values()).map((child) => (
          <DirectoryComponent key={child.name} directory={child} selectedFile={selectedFile} onSelect={onSelect} />
        ))}
      {isOpen &&
        Array.from(directory.files.values()).map((child) => (
          <FileComponent key={child.name} file={child} selectedFile={selectedFile} onSelect={onSelect} />
        ))}
    </div>
  );
};

type ExplorerProps = {
  rootDirectory?: EditorState['root'];
  selectedFile?: File;
  onSelect?: (file?: File) => void;
};

export const Explorer = ({ rootDirectory, selectedFile, onSelect }: ExplorerProps) => {
  if (!rootDirectory) return <div className='pl-2'>Directory not found</div>;
  return (
    <>
      <DirectoryComponent directory={rootDirectory} selectedFile={selectedFile} onSelect={onSelect} />
      <ActionMenu>
        <MenuItems config={contextMenuItemConfig()} />
      </ActionMenu>
    </>
  );
};
