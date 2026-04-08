import React, { useCallback } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import DraggableFlatList, { type RenderItemParams } from 'react-native-draggable-flatlist';

import { CtaButton } from '@/components/Molecules/CtaButton';
import { DashedActionTile } from '@/components/Molecules/DashedActionTile';
import { MediaSourcePickerModal } from '@/components/Molecules/MediaSourcePickerModal';
import { Typography } from '@/components/Typography';
import type { LocalMediaItemId } from '@/features/listing-wizard';

import type { MediaDocumentsWizardPhotoTileVm, MediaDocumentsWizardViewProps } from './types';
import { PhotoTile } from './PhotoTile';

export function MediaDocumentsWizardView(props: MediaDocumentsWizardViewProps) {
  const {
    styles,
    copy,
    isPicking,
    photoTiles,
    videoRows,
    sourceModal,
    onOpenSourceModal,
    onCloseSourceModal,
    onRemovePhotoAt,
    onReorderPhotos,
    onRemoveVideoAt,
    onPickPhotoCamera,
    onPickPhotoGallery,
    onPickVideoCamera,
    onPickVideoGallery,
  } = props;

  const renderPhotoTile = useCallback(
    (params: RenderItemParams<MediaDocumentsWizardPhotoTileVm>) => {
      const item = params.item;
      const ID = params.item.id;
      const drag = params.drag;
      const isActive = params.isActive;

      if (ID === 'empty') {
        return (
          <DashedActionTile
            variant="grid"
            titleLines={['Добавить', 'фото']}
            onPress={() => onOpenSourceModal('photo')}
            disabled={isPicking}
            containerStyle={styles.gridItem}
          />
        );
      }

      return (
        <PhotoTile
          styles={styles}
          item={item}
          drag={drag}
          isActive={isActive}
          removeLabel={copy.removeLabel}
          onRemoveAtIndex={onRemovePhotoAt}
        />
      );
    },
    [copy.removeLabel, isPicking, onOpenSourceModal, onRemovePhotoAt, styles],
  );

  return (
    <>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.root} testID="listing-wizard-step3-root">
          {/* Alias testID для консистентных e2e/smoke тестов (step-<index>-root). */}
          <View testID="listing-wizard-step-3-root" />
          <Typography style={styles.hint}>{copy.hint}</Typography>

          <View>
            {photoTiles.length > 0 ? (
              <View style={styles.gridWrap} testID="listing-wizard-step3-photos-grid">
                <DraggableFlatList
                  key="photo-tiles"
                  data={[...photoTiles, { id: 'empty', index: photoTiles.length, uri: '', accessibilityLabel: '' }]}
                  keyExtractor={(x) => x.id}
                  renderItem={renderPhotoTile}
                  numColumns={3}
                  onDragEnd={({ data }) => onReorderPhotos(data.map((x) => x.id as LocalMediaItemId))}
                  contentContainerStyle={styles.gridContent}
                  activationDistance={10}
                  testID="listing-wizard-step3-photos-draggable"
                />
              </View>
            ) : <Pressable
              style={styles.dashedCard}
              onPress={() => onOpenSourceModal('photo')}
              disabled={isPicking}
              accessibilityRole="button"
              accessibilityLabel={copy.photosPickLabel}
              testID="listing-wizard-step3-pick-photos"
            >
              <Typography weight="bold" style={styles.dashedTitle}>
                {copy.photosPickLabel}
              </Typography>
              <Typography style={styles.dashedSub}>{copy.photosPickHint}</Typography>
            </Pressable>}
          </View>

          <Typography weight="bold" style={styles.sectionTitle}>
            {copy.videoPickLabel}
          </Typography>

          <View>
            {videoRows.length > 0 ? (
              <View style={styles.videoList} testID="listing-wizard-step3-videos-list">
                {[...videoRows, { id: 'empty', index: videoRows.length, label: '' },].map((row) => {
                  if (row.id === 'empty') {
                    return (
                      <DashedActionTile
                        variant="grid"
                        titleLines={['Добавить', 'видео']}
                        onPress={() => onOpenSourceModal('video')}
                        disabled={isPicking}
                        containerStyle={styles.gridItem}
                      />
                    );
                  }
                  return (
                    <View key={row.id} style={styles.videoRow} testID={`listing-wizard-step3-video-${row.index}`}>
                      <Typography style={styles.videoRowLabel}>{row.label}</Typography>
                      <CtaButton
                        size="s"
                        variant="dangerSubtle"
                        label={copy.removeLabel}
                        onPress={() => onRemoveVideoAt(row.index)}
                        testID={`listing-wizard-step3-video-remove-${row.index}`}
                      />
                    </View>
                  )
                })}
              </View>
            ) : <Pressable
              style={styles.dashedCard}
              onPress={() => onOpenSourceModal('video')}
              disabled={isPicking}
              accessibilityRole="button"
              accessibilityLabel={copy.videoPickLabel}
              testID="listing-wizard-step3-pick-videos"
            >
              <Typography weight="bold" style={styles.dashedTitle}>
                {copy.videoPickLabel}
              </Typography>
              <Typography style={styles.dashedSub}>{copy.videoPickHint}</Typography>
              {isPicking ? <Typography style={styles.dashedSub}>{copy.compressingLabel}</Typography> : null}
            </Pressable>}
          </View>
        </View>
      </ScrollView>
      <MediaSourcePickerModal
        copy={copy}
        sourceModal={sourceModal}
        onClose={onCloseSourceModal}
        onPickPhotoCamera={onPickPhotoCamera}
        onPickPhotoGallery={onPickPhotoGallery}
        onPickVideoCamera={onPickVideoCamera}
        onPickVideoGallery={onPickVideoGallery}
        testIDPrefix="listing-wizard-step3-source"
      />
    </>
  );
}

